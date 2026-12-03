// ===== TYPE LABELS =====
const typeLabels = {
    anime: { label: "Anime", badge: "badge-anime", icon: "🎌" },
    kdrama: { label: "K-Drama", badge: "badge-kdrama", icon: "🇰🇷" },
    movie: { label: "Movie", badge: "badge-movie", icon: "🎬" },
    sitcom: { label: "Sitcom", badge: "badge-sitcom", icon: "😂" },
    series: { label: "Series", badge: "badge-series", icon: "📺" }
};

// ===== STATE =====
let source;                 // TMDBSource or DemoSource, chosen at startup
let featuredShows = [];
let heroIndex = 0;
let heroInterval;
let currentModalKey = null;
let searchToken = 0;
let viewToken = 0;

// ===== HELPERS =====
const $ = id => document.getElementById(id);
const esc = str => String(str ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[c]));
const debounce = (fn, ms) => {
    let t;
    return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
};
const ratingText = show => show.rating != null ? `${show.rating}% Match` : "New";
const labelFor = show => typeLabels[show.type] || typeLabels.series;
// Demo titles play local files; live titles play their official trailer.
const playLabel = show => show.video || show.mediaType === "demo" ? "Play" : "Play Trailer";

// ===== DOM ELEMENTS =====
const navbar = $("navbar");
const searchContainer = $("search-container");
const searchToggle = $("search-toggle");
const searchInput = $("search-input");
const heroBackdrop = $("hero-backdrop");
const heroContent = $("hero-content");
const heroTitle = $("hero-title");
const heroDescription = $("hero-description");
const heroBadge = $("hero-badge");
const heroIndicators = $("hero-indicators");
const contentEl = $("content");
const modalOverlay = $("modal-overlay");
const playerOverlay = $("player-overlay");
const videoPlayer = $("video-player");
const videoSource = $("video-source");
const trailerFrame = $("trailer-frame");
const playerNoVideo = $("player-no-video");
const playerTitle = $("player-title");
const toast = $("toast");
const toastText = $("toast-text");

// ===== MY LIST (localStorage) =====
// Stores small show snapshots so the list works without re-fetching.
const MYLIST_KEY = "streamverse-mylist-v2";

function loadMyList() {
    const saved = JSON.parse(localStorage.getItem(MYLIST_KEY) || "null");
    if (saved) return saved;
    // Migrate the v1 list (array of demo show ids).
    const legacy = JSON.parse(localStorage.getItem("streamverse-mylist") || "[]");
    return legacy
        .map(id => demoShows.find(s => s.id === id))
        .filter(Boolean)
        .map(s => snapshot({ ...s, key: `demo-${s.id}`, mediaType: "demo", backdrop: s.poster }));
}

function snapshot(show) {
    const { key, id, mediaType, type, title, genre, genreIds, year, rating, synopsis, poster, backdrop, gradient, video, episodes } = show;
    return { key, id, mediaType, type, title, genre, genreIds, year, rating, synopsis, poster, backdrop, gradient, video, episodes };
}

let myList = loadMyList();
const saveMyList = () => localStorage.setItem(MYLIST_KEY, JSON.stringify(myList));
const inMyList = show => myList.some(s => s.key === show.key);
// Only show entries that belong to the active data source.
const visibleMyList = () => myList.filter(s => (source.mode === "demo") === (s.mediaType === "demo"));

// ===== NAVBAR SCROLL =====
window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 50);
});

// ===== SEARCH =====
searchToggle.addEventListener("click", () => {
    searchContainer.classList.toggle("open");
    if (searchContainer.classList.contains("open")) {
        searchInput.focus();
    } else {
        searchInput.value = "";
        renderHome();
    }
});

const runSearch = debounce(async q => {
    const token = ++searchToken;
    ++viewToken;
    showLoading();
    try {
        const results = await source.search(q);
        if (token !== searchToken) return;
        renderSearchResults(results, q);
    } catch {
        if (token === searchToken) renderMessage("Search failed. Please try again.");
    }
}, 300);

searchInput.addEventListener("input", e => {
    const q = e.target.value.trim();
    if (q.length === 0) {
        ++searchToken;
        renderHome();
        return;
    }
    runSearch(q);
});

// ===== NAV FILTER =====
document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", e => {
        e.preventDefault();
        document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
        link.classList.add("active");
        const filter = link.dataset.filter;

        if (filter === "all") renderHome();
        else if (filter === "mylist") renderMyList();
        else renderRows(() => source.filterRows(filter), "No titles in this category");
    });
});

$("logo").addEventListener("click", () => document.querySelector('.nav-link[data-filter="all"]').click());

// ===== HERO BANNER =====
function updateHero(index) {
    const show = featuredShows[index];
    if (!show) return;

    heroContent.style.animation = "none";
    heroContent.offsetHeight; // force reflow
    heroContent.style.animation = "heroSlideIn 0.8s ease-out";

    heroBackdrop.style.backgroundImage = show.backdrop ? `url('${show.backdrop}')` : show.gradient;

    heroTitle.textContent = show.title;
    heroDescription.textContent = show.synopsis;

    const metaEl = $("hero-meta");
    metaEl.querySelector(".hero-rating").textContent = ratingText(show);
    metaEl.querySelector(".hero-year").textContent = show.year;
    metaEl.querySelector(".hero-genre").textContent = show.genre[0] || "";

    const info = labelFor(show);
    heroBadge.textContent = `${info.icon} Featured ${info.label}`;

    document.querySelectorAll(".hero-indicator").forEach((ind, i) => {
        ind.classList.toggle("active", i === index);
    });

    $("hero-play-label").textContent = playLabel(show);
    $("hero-play-btn").onclick = () => openPlayer(show);
    $("hero-info-btn").onclick = () => openModal(show);
}

function initHero() {
    heroIndicators.innerHTML = featuredShows.map((_, i) =>
        `<div class="hero-indicator ${i === 0 ? "active" : ""}" data-index="${i}"></div>`
    ).join("");

    heroIndicators.addEventListener("click", e => {
        if (e.target.classList.contains("hero-indicator")) {
            heroIndex = parseInt(e.target.dataset.index);
            updateHero(heroIndex);
            resetHeroInterval();
        }
    });

    updateHero(0);
    startHeroInterval();
}

function startHeroInterval() {
    if (featuredShows.length < 2) return;
    heroInterval = setInterval(() => {
        heroIndex = (heroIndex + 1) % featuredShows.length;
        updateHero(heroIndex);
    }, 6000);
}

function resetHeroInterval() {
    clearInterval(heroInterval);
    startHeroInterval();
}

// ===== SHOW CARD =====
function createCard(show) {
    const card = document.createElement("div");
    card.className = "show-card";
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-label", show.title);

    const posterHTML = show.poster
        ? `<img class="card-poster" src="${esc(show.poster)}" alt="${esc(show.title)}" loading="lazy">`
        : `<div class="card-gradient-poster" style="background:${esc(show.gradient)}">${esc(show.title)}</div>`;

    const info = labelFor(show);

    card.innerHTML = `
        ${posterHTML}
        <span class="card-type-badge ${info.badge}">${info.label}</span>
        <div class="card-play-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><polygon points="5 3 19 12 5 21 5 3"/></svg>
        </div>
        <div class="card-overlay">
            <div class="card-title">${esc(show.title)}</div>
            <div class="card-meta">
                <span class="card-rating">${show.rating != null ? `${show.rating}%` : "New"}</span>
                <span class="card-year">${esc(show.year)}</span>
                <span class="card-genre">${esc(show.genre[0] || "")}</span>
            </div>
            <div class="card-synopsis">${esc(show.synopsis)}</div>
        </div>
    `;

    card.addEventListener("click", () => openModal(show));
    card.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openModal(show); }
    });
    return card;
}

// ===== CONTENT RENDERING =====
function showLoading() {
    contentEl.innerHTML = `
        <section class="content-row">
            <div class="row-header"><h2 class="row-title skeleton-text">Loading…</h2></div>
            <div class="row-carousel">${'<div class="show-card skeleton-card"></div>'.repeat(8)}</div>
        </section>`;
}

function renderMessage(message) {
    contentEl.innerHTML = `<div class="empty-state"><p>${esc(message)}</p></div>`;
}

async function renderRows(loadRows, emptyMessage) {
    const token = ++viewToken;
    showLoading();
    try {
        const rows = await loadRows();
        if (token !== viewToken) return;
        contentEl.innerHTML = "";
        if (!rows.length) return renderMessage(emptyMessage);
        rows.forEach(r => contentEl.appendChild(createRow(r.title, r.items)));
    } catch {
        if (token === viewToken) renderMessage("Couldn't load titles. Please try again later.");
    }
}

// Home = curated rows + "Because you liked X" rows built from My List.
function renderHome() {
    return renderRows(async () => {
        const liked = visibleMyList().slice(-2).reverse();
        const [rows, ...recRows] = await Promise.all([
            source.homeRows(),
            ...liked.map(async show => ({
                title: `💡 Because you liked ${show.title}`,
                items: await source.recommendations(show).catch(() => [])
            }))
        ]);
        const personal = recRows.filter(r => r.items.length);
        return [...rows.slice(0, 1), ...personal, ...rows.slice(1)];
    }, "Nothing to show yet");
}

function renderSearchResults(results, query) {
    contentEl.innerHTML = "";
    if (results.length === 0) {
        contentEl.innerHTML = `
            <div class="empty-state">
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                <p>No results found for "${esc(query)}"</p>
            </div>`;
        return;
    }
    contentEl.appendChild(createRow(`Search results for "${query}"`, results));
}

function renderMyList() {
    ++viewToken;
    contentEl.innerHTML = "";
    const list = visibleMyList();
    if (list.length === 0) {
        contentEl.innerHTML = `
            <div class="empty-state">
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                <p>Your list is empty. Click the + button on a title to add it, and we'll recommend similar picks on Home!</p>
            </div>`;
        return;
    }
    contentEl.appendChild(createRow("📌 My List", list.slice().reverse()));
}

function createRow(title, showList) {
    const row = document.createElement("section");
    row.className = "content-row";
    row.innerHTML = `
        <div class="row-header">
            <h2 class="row-title">${esc(title)}</h2>
            <div class="row-controls">
                <button class="row-btn row-btn-left" aria-label="Scroll left">‹</button>
                <button class="row-btn row-btn-right" aria-label="Scroll right">›</button>
            </div>
        </div>
        <div class="row-carousel"></div>
    `;

    const carousel = row.querySelector(".row-carousel");
    showList.forEach(show => carousel.appendChild(createCard(show)));

    const scrollAmount = 420;
    row.querySelector(".row-btn-left").addEventListener("click", () => {
        carousel.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    });
    row.querySelector(".row-btn-right").addEventListener("click", () => {
        carousel.scrollBy({ left: scrollAmount, behavior: "smooth" });
    });

    return row;
}

// ===== DETAIL MODAL =====
function fillModalBasics(show) {
    $("modal-banner").style.backgroundImage = show.backdrop ? `url('${show.backdrop}')` : show.gradient;
    $("modal-title").textContent = show.title;
    $("modal-description").textContent = show.synopsis;

    const meta = $("modal-meta");
    meta.querySelector(".modal-rating").textContent = ratingText(show);
    meta.querySelector(".modal-year").textContent = show.year;
    meta.querySelector(".modal-episodes").textContent =
        show.type === "movie" || show.mediaType === "movie" ? "Film" : show.episodes ? `${show.episodes} Episodes` : "Series";

    $("modal-tags").innerHTML = show.genre.map(g => `<span class="modal-tag">${esc(g)}</span>`).join("") +
        `<span class="modal-tag">${labelFor(show).label}</span>`;
    $("modal-cast").textContent = "";
}

function providerLogos(list) {
    return list.map(p => p.logo
        ? `<img class="provider-logo" src="${esc(p.logo)}" alt="${esc(p.name)}" title="${esc(p.name)}" loading="lazy">`
        : `<span class="modal-tag">${esc(p.name)}</span>`
    ).join("");
}

function renderProviders(providers) {
    const section = $("modal-providers-section");
    const el = $("modal-providers");
    if (source.mode === "demo") { section.hidden = true; return; }
    section.hidden = false;

    const groups = providers ? [["Stream", providers.stream], ["Rent", providers.rent], ["Buy", providers.buy]]
        .filter(([, list]) => list.length) : [];

    if (!groups.length) {
        el.innerHTML = `<p class="modal-muted">Not currently available to stream in your region (${esc(REGION)}).</p>`;
        return;
    }
    el.innerHTML = groups.map(([label, list]) => `
        <div class="provider-group">
            <span class="provider-label">${label}</span>
            <div class="provider-list">${providerLogos(list)}</div>
        </div>`).join("") +
        `<a class="provider-link" href="${esc(providers.link)}" target="_blank" rel="noopener">See all options on TMDB →</a>
         <p class="modal-muted attribution">Streaming availability data by JustWatch.</p>`;
}

function renderSeasons(details, show) {
    const section = $("modal-episodes-section");
    const list = $("episode-list");
    list.innerHTML = "";

    if (details.seasons.length) {
        section.hidden = false;
        section.querySelector("h3").textContent = `Seasons (${details.seasons.length})`;
        details.seasons.forEach((s, i) => {
            const item = document.createElement("div");
            item.className = "episode-item";
            item.innerHTML = `
                <span class="episode-num">${i + 1}</span>
                <div class="episode-info">
                    <div class="episode-title">${esc(s.name)}</div>
                    <div class="episode-duration">${s.episodes} episodes${s.year ? ` · ${esc(s.year)}` : ""}</div>
                </div>`;
            list.appendChild(item);
        });
    } else if (show.mediaType === "demo" && show.video) {
        section.hidden = false;
        section.querySelector("h3").textContent = "Watch";
        const item = document.createElement("div");
        item.className = "episode-item";
        item.innerHTML = `
            <span class="episode-num">▶</span>
            <div class="episode-info"><div class="episode-title">Play video</div></div>
            <div class="episode-play"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg></div>`;
        item.addEventListener("click", () => openPlayer(show));
        list.appendChild(item);
    } else {
        section.hidden = true;
    }
}

function renderRecommendations(recs) {
    const section = $("modal-recs-section");
    const grid = $("modal-recs");
    grid.innerHTML = "";
    section.hidden = !recs.length;
    recs.forEach(show => grid.appendChild(createCard(show)));
}

async function openModal(show) {
    currentModalKey = show.key;
    fillModalBasics(show);
    updateListButton(show);
    $("modal-play-label").textContent = playLabel(show);
    $("modal-play-btn").disabled = false;
    $("modal-play-btn").onclick = () => openPlayer(show);
    $("modal-providers").innerHTML = `<p class="modal-muted">Loading…</p>`;
    $("modal-providers-section").hidden = source.mode === "demo";
    $("modal-episodes-section").hidden = true;
    $("modal-recs-section").hidden = true;

    modalOverlay.classList.add("open");
    modalOverlay.querySelector(".modal").scrollTop = 0;
    document.body.style.overflow = "hidden";

    try {
        const details = await source.details(show);
        if (currentModalKey !== show.key) return; // user opened something else meanwhile

        const full = { ...show, ...details.show, key: show.key, episodes: details.numberOfEpisodes || show.episodes };
        fillModalBasics(full);
        if (details.runtime && full.mediaType === "movie") {
            $("modal-meta").querySelector(".modal-episodes").textContent =
                `${Math.floor(details.runtime / 60)}h ${details.runtime % 60}m`;
        }
        if (details.cast.length) $("modal-cast").textContent = `Starring: ${details.cast.join(", ")}`;

        if (source.mode === "tmdb" && !details.trailerKey) {
            $("modal-play-label").textContent = "No Trailer";
            $("modal-play-btn").disabled = true;
        }
        $("modal-play-btn").onclick = () => openPlayer(full, details.trailerKey);

        renderProviders(details.providers);
        renderSeasons(details, full);
        renderRecommendations(details.recommendations);
    } catch {
        if (currentModalKey === show.key) {
            $("modal-providers").innerHTML = `<p class="modal-muted">Couldn't load details.</p>`;
        }
    }
}

$("modal-close").addEventListener("click", closeModal);
modalOverlay.addEventListener("click", e => {
    if (e.target === modalOverlay) closeModal();
});

function closeModal() {
    currentModalKey = null;
    modalOverlay.classList.remove("open");
    document.body.style.overflow = "";
}

// ===== MY LIST BUTTON =====
const ICON_PLUS = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`;
const ICON_CHECK = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>`;

function updateListButton(show) {
    const btn = $("modal-list-btn");
    const inList = inMyList(show);
    btn.classList.toggle("in-list", inList);
    btn.innerHTML = inList ? ICON_CHECK : ICON_PLUS;
    btn.title = inList ? "Remove from My List" : "Add to My List";
    btn.onclick = () => toggleMyList(show);
}

function toggleMyList(show) {
    if (inMyList(show)) {
        myList = myList.filter(s => s.key !== show.key);
        showToast(`Removed "${show.title}" from My List`);
    } else {
        myList.push(snapshot(show));
        showToast(`Added "${show.title}" to My List`);
    }
    saveMyList();
    updateListButton(show);
    if (document.querySelector('.nav-link[data-filter="mylist"]').classList.contains("active")) renderMyList();
}

// ===== PLAYER (local video or YouTube trailer) =====
async function openPlayer(show, trailerKey) {
    closeModal();
    playerTitle.textContent = playLabel(show) === "Play" ? show.title : `${show.title} — Trailer`;
    videoPlayer.classList.add("hidden");
    trailerFrame.classList.add("hidden");
    playerNoVideo.classList.add("hidden");
    playerOverlay.classList.add("open");
    document.body.style.overflow = "hidden";

    // 1) Your own local video file (demo catalog `video` field)
    if (show.video) {
        videoSource.src = show.video;
        videoPlayer.classList.remove("hidden");
        videoPlayer.load();
        videoPlayer.play().catch(() => { });
        return;
    }

    // 2) Official trailer via YouTube embed
    if (trailerKey === undefined && source.mode === "tmdb") {
        try { trailerKey = (await source.details(show)).trailerKey; } catch { trailerKey = null; }
        if (!playerOverlay.classList.contains("open")) return;
    }
    if (trailerKey) {
        trailerFrame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(trailerKey)}?autoplay=1&rel=0`;
        trailerFrame.classList.remove("hidden");
        return;
    }

    const demo = source.mode === "demo";
    $("player-no-video-text").textContent = demo ? "No video file for this demo title" : "No trailer available for this title";
    $("player-hint").innerHTML = demo
        ? "Drop a video you own into <code>videos/</code> and set the title's <code>video</code> field in <code>js/demo-catalog.js</code>."
        : "Open <strong>More Info</strong> to see where you can watch it.";
    playerNoVideo.classList.remove("hidden");
}

$("player-close").addEventListener("click", closePlayer);
playerOverlay.addEventListener("click", e => {
    if (e.target === playerOverlay) closePlayer();
});

function closePlayer() {
    playerOverlay.classList.remove("open");
    videoPlayer.pause();
    trailerFrame.src = "about:blank";
    document.body.style.overflow = "";
}

// ===== TOAST =====
let toastTimer;
function showToast(message) {
    toastText.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2500);
}

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
        if (playerOverlay.classList.contains("open")) closePlayer();
        else if (modalOverlay.classList.contains("open")) closeModal();
    }
    if (e.key === "/" && document.activeElement !== searchInput) {
        e.preventDefault();
        searchContainer.classList.add("open");
        searchInput.focus();
    }
});

// ===== INIT =====
async function init() {
    showLoading();
    try {
        source = new TMDBSource();
        await source.init();
    } catch {
        source = new DemoSource(demoShows);
        $("demo-banner").hidden = false;
    }
    document.body.dataset.mode = source.mode;

    try { featuredShows = await source.featured(); } catch { featuredShows = []; }
    if (featuredShows.length) initHero();
    renderHome();
}

init();
