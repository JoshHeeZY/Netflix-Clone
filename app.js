// ===== SHOW CATALOG DATA =====
const shows = [
    // ===== ANIME =====
    {
        id: 1,
        title: "Demon Slayer Chronicles",
        type: "anime",
        genre: ["Action", "Fantasy", "Adventure"],
        year: 2024,
        rating: 97,
        episodes: 26,
        synopsis: "A young warrior embarks on a perilous journey to avenge his family, wielding an ancient katana passed down through generations. In a world where demons lurk in every shadow, he must master the art of breathing techniques to survive and protect the ones he loves.",
        poster: "images/demon-slayer.png",
        video: "",
        featured: true
    },
    {
        id: 3,
        title: "Neon Genesis Code",
        type: "anime",
        genre: ["Sci-Fi", "Cyberpunk", "Action"],
        year: 2025,
        rating: 93,
        episodes: 24,
        synopsis: "In a dystopian future where humanity is linked to AI through neural implants, a rogue hacker discovers a code that could either save civilization or destroy it forever. The line between human and machine has never been thinner.",
        poster: "images/neon-genesis.png",
        video: "",
        featured: true
    },
    {
        id: 5,
        title: "Spirit Garden",
        type: "anime",
        genre: ["Fantasy", "Adventure", "Slice of Life"],
        year: 2024,
        rating: 94,
        episodes: 13,
        synopsis: "A lonely girl discovers a hidden garden floating in the sky, inhabited by gentle spirits and magical creatures. As she befriends them, she learns about the delicate balance between the spirit world and her own — and the price of disrupting it.",
        poster: "images/spirit-garden.png",
        video: ""
    },
    {
        id: 7,
        title: "Tokyo Raiders",
        type: "anime",
        genre: ["Action", "Comedy", "Mecha"],
        year: 2025,
        rating: 89,
        episodes: 24,
        synopsis: "When alien invaders descend upon Tokyo, an unlikely team of misfits must pilot experimental mechas to defend humanity. Explosive battles and witty banter make this the most exhilarating ride of the year.",
        poster: "",
        gradient: "linear-gradient(135deg, #1a1a2e, #e94560)",
        video: ""
    },
    {
        id: 9,
        title: "Blade of the Wind",
        type: "anime",
        genre: ["Action", "Samurai", "Drama"],
        year: 2024,
        rating: 91,
        episodes: 22,
        synopsis: "A wandering ronin with a tragic past seeks redemption by protecting a village from a ruthless warlord. Each swing of his blade carries the weight of honor, duty, and the ghosts that haunt him.",
        poster: "",
        gradient: "linear-gradient(135deg, #0f3443, #34e89e)",
        video: ""
    },
    {
        id: 11,
        title: "Celestial Academy",
        type: "anime",
        genre: ["Fantasy", "School", "Romance"],
        year: 2025,
        rating: 87,
        episodes: 12,
        synopsis: "When a powerless student accidentally enrolls in an elite academy for celestial beings, she must navigate magical rivalries, forbidden romances, and a dark prophecy that only she can fulfill.",
        poster: "",
        gradient: "linear-gradient(135deg, #667eea, #764ba2)",
        video: ""
    },

    // ===== K-DRAMA =====
    {
        id: 2,
        title: "Crash Landing on Love",
        type: "kdrama",
        genre: ["Romance", "Comedy", "Drama"],
        year: 2024,
        rating: 95,
        episodes: 16,
        synopsis: "When a paragliding accident drops a South Korean heiress into North Korea, she finds herself hidden and protected by a stoic military officer. As danger closes in, an impossible romance blooms between two people from different worlds.",
        poster: "images/crash-landing.png",
        video: "",
        featured: true
    },
    {
        id: 4,
        title: "Squid Game: Survival",
        type: "kdrama",
        genre: ["Thriller", "Suspense", "Drama"],
        year: 2025,
        rating: 96,
        episodes: 10,
        synopsis: "Hundreds of desperate contestants are lured into a deadly competition where childhood games turn lethal. Behind the masks and mayhem lies a sinister truth about the ultra-rich pulling the strings in this nail-biting thriller.",
        poster: "images/squid-game.png",
        video: ""
    },
    {
        id: 6,
        title: "Kingdom of Shadows",
        type: "kdrama",
        genre: ["Historical", "Thriller", "Horror"],
        year: 2025,
        rating: 92,
        episodes: 12,
        synopsis: "In the Joseon dynasty, a crown prince investigates a mysterious plague that turns the dead into ravenous creatures. Political conspiracies and ancient curses collide in this epic historical thriller that redefines the genre.",
        poster: "images/kingdom-shadows.png",
        video: ""
    },
    {
        id: 8,
        title: "Love Alarm",
        type: "kdrama",
        genre: ["Romance", "Sci-Fi", "Drama"],
        year: 2024,
        rating: 90,
        episodes: 14,
        synopsis: "In a world where a magical app alerts you when someone within 10 meters likes you, a young woman navigates the complications of digital love. But what happens when the app reveals feelings that were meant to stay hidden?",
        poster: "",
        gradient: "linear-gradient(135deg, #2d1b69, #e91e8c)",
        video: ""
    },
    {
        id: 10,
        title: "Itaewon Dreams",
        type: "kdrama",
        genre: ["Drama", "Business", "Romance"],
        year: 2024,
        rating: 88,
        episodes: 16,
        synopsis: "An ambitious ex-convict opens a restaurant in Seoul's trendiest neighborhood, challenging the establishment with bold flavors and bolder ambitions. Along the way, friendships and romances ignite in the electric streets of Itaewon.",
        poster: "",
        gradient: "linear-gradient(135deg, #232526, #f7971e)",
        video: ""
    },
    {
        id: 12,
        title: "Vincenzo's Shadow",
        type: "kdrama",
        genre: ["Crime", "Comedy", "Action"],
        year: 2025,
        rating: 94,
        episodes: 20,
        synopsis: "An Italian-Korean mafia consigliere returns to Seoul to recover hidden gold, but finds himself entangled with quirky tenants fighting a corrupt corporation. Dark humor meets high-stakes action in this fan-favorite drama.",
        poster: "",
        gradient: "linear-gradient(135deg, #141e30, #e74c3c)",
        video: ""
    },

    // ===== MOVIES =====
    {
        id: 13,
        title: "The Last Horizon",
        type: "movie",
        genre: ["Sci-Fi", "Adventure", "Drama"],
        year: 2025,
        rating: 94,
        episodes: 1,
        synopsis: "When Earth's last habitable zone begins to collapse, a retired astronaut is called back for one final mission to find a new home for humanity beyond the stars. A breathtaking journey through space and the human spirit.",
        poster: "",
        gradient: "linear-gradient(135deg, #0c0c1d, #1e3a5f, #00b4d8)",
        video: "",
        featured: true
    },
    {
        id: 14,
        title: "Midnight in Paris",
        type: "movie",
        genre: ["Romance", "Comedy", "Fantasy"],
        year: 2024,
        rating: 91,
        episodes: 1,
        synopsis: "A struggling writer on vacation in Paris discovers that at midnight, a mysterious car takes him back to the 1920s where he mingles with literary legends. But the past holds secrets that could change his future forever.",
        poster: "",
        gradient: "linear-gradient(135deg, #1a0533, #4a1942, #e8a87c)",
        video: ""
    },
    {
        id: 15,
        title: "Shadow Protocol",
        type: "movie",
        genre: ["Action", "Thriller", "Espionage"],
        year: 2025,
        rating: 93,
        episodes: 1,
        synopsis: "A disavowed spy discovers a global conspiracy that reaches the highest levels of government. With no allies and every agency hunting him, he must expose the truth before a devastating weapon is unleashed on the world.",
        poster: "",
        gradient: "linear-gradient(135deg, #0d0d0d, #1a1a2e, #c0392b)",
        video: ""
    },
    {
        id: 16,
        title: "Ocean's Requiem",
        type: "movie",
        genre: ["Drama", "Mystery", "Thriller"],
        year: 2024,
        rating: 89,
        episodes: 1,
        synopsis: "A marine biologist investigating a series of mysterious deep-sea phenomena stumbles upon an ancient underwater civilization. What she finds could rewrite history — if the shadowy organization tracking her doesn't silence her first.",
        poster: "",
        gradient: "linear-gradient(135deg, #0a1628, #1e3c72, #2a5298)",
        video: ""
    },
    {
        id: 17,
        title: "The Grand Heist",
        type: "movie",
        genre: ["Crime", "Comedy", "Action"],
        year: 2025,
        rating: 90,
        episodes: 1,
        synopsis: "A charismatic thief assembles an eclectic team of experts to pull off the most audacious museum heist in history. But when betrayal strikes from within, the plan unravels into a high-stakes game of cat and mouse.",
        poster: "",
        gradient: "linear-gradient(135deg, #1c1c1c, #c69749, #f0e68c)",
        video: ""
    },

    // ===== SITCOMS =====
    {
        id: 18,
        title: "Apartment 4B",
        type: "sitcom",
        genre: ["Comedy", "Slice of Life", "Romance"],
        year: 2024,
        rating: 92,
        episodes: 22,
        synopsis: "Six twenty-somethings navigate the chaos of adult life in a cramped city apartment. Between awkward dates, career disasters, and midnight snack wars, they discover that the best Family is the one you choose.",
        poster: "",
        gradient: "linear-gradient(135deg, #f093fb, #f5576c)",
        video: ""
    },
    {
        id: 19,
        title: "Office Chaos",
        type: "sitcom",
        genre: ["Comedy", "Workplace", "Mockumentary"],
        year: 2025,
        rating: 95,
        episodes: 24,
        synopsis: "A documentary crew follows the daily absurdities of a mid-level paper company where the well-meaning but clueless boss creates more problems than he solves. Cringe comedy at its absolute finest.",
        poster: "",
        gradient: "linear-gradient(135deg, #667eea, #43e97b)",
        video: "",
        featured: true
    },
    {
        id: 20,
        title: "Brooklyn Nine-Lives",
        type: "sitcom",
        genre: ["Comedy", "Crime", "Ensemble"],
        year: 2024,
        rating: 93,
        episodes: 20,
        synopsis: "A talented but immature detective clashes with his new no-nonsense captain at a Brooklyn police precinct. Hilarious cases, lovable misfits, and surprisingly heartfelt moments make this a binge-worthy gem.",
        poster: "",
        gradient: "linear-gradient(135deg, #1e3c72, #2a5298, #f39c12)",
        video: ""
    },
    {
        id: 21,
        title: "Café Culture",
        type: "sitcom",
        genre: ["Comedy", "Drama", "Romance"],
        year: 2025,
        rating: 88,
        episodes: 18,
        synopsis: "The quirky staff and regulars of an indie café form an unlikely community where every latte comes with unsolicited life advice. Love triangles, startup dreams, and espresso emergencies keep things brewing.",
        poster: "",
        gradient: "linear-gradient(135deg, #6a3093, #a044ff, #c471ed)",
        video: ""
    },
    {
        id: 22,
        title: "Space Station Sitcom",
        type: "sitcom",
        genre: ["Comedy", "Sci-Fi", "Adventure"],
        year: 2025,
        rating: 87,
        episodes: 16,
        synopsis: "A dysfunctional crew aboard a budget space station must keep humanity's last outpost running despite broken equipment, alien mishaps, and a captain who got the job through a clerical error.",
        poster: "",
        gradient: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
        video: ""
    }
];

// ===== CATEGORY DEFINITIONS =====
const categories = [
    { title: "🔥 Trending Now", filter: s => s.rating >= 93 },
    { title: "🎬 Movies", filter: s => s.type === "movie" },
    { title: "🇰🇷 K-Drama", filter: s => s.type === "kdrama" },
    { title: "🎌 Anime", filter: s => s.type === "anime" },
    { title: "😂 Sitcoms", filter: s => s.type === "sitcom" },
    { title: "⭐ New Releases", filter: s => s.year >= 2025 },
    { title: "💜 Top Rated", filter: s => s.rating >= 92 }
];

// ===== STATE =====
let myList = JSON.parse(localStorage.getItem("streamverse-mylist") || "[]");
let heroIndex = 0;
let heroInterval;
const featuredShows = shows.filter(s => s.featured);

// ===== DOM ELEMENTS =====
const $ = id => document.getElementById(id);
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
const modalEl = $("modal");
const playerOverlay = $("player-overlay");
const videoPlayer = $("video-player");
const videoSource = $("video-source");
const playerNoVideo = $("player-no-video");
const playerTitle = $("player-title");
const toast = $("toast");
const toastText = $("toast-text");

// ===== TYPE LABELS =====
const typeLabels = {
    anime: { label: "Anime", badge: "badge-anime", icon: "🎌" },
    kdrama: { label: "K-Drama", badge: "badge-kdrama", icon: "🇰🇷" },
    movie: { label: "Movie", badge: "badge-movie", icon: "🎬" },
    sitcom: { label: "Sitcom", badge: "badge-sitcom", icon: "😂" }
};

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
        renderContent();
    }
});

searchInput.addEventListener("input", (e) => {
    const q = e.target.value.toLowerCase().trim();
    if (q.length === 0) {
        renderContent();
        return;
    }
    const results = shows.filter(s =>
        s.title.toLowerCase().includes(q) ||
        s.genre.some(g => g.toLowerCase().includes(q)) ||
        s.type.includes(q)
    );
    renderSearchResults(results, q);
});

// ===== NAV FILTER =====
document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
        link.classList.add("active");
        const filter = link.dataset.filter;

        if (filter === "all") {
            renderContent();
        } else if (filter === "mylist") {
            renderMyList();
        } else {
            const filtered = shows.filter(s => s.type === filter);
            const info = typeLabels[filter];
            renderFilteredContent(filtered, `${info.icon} ${info.label} Collection`);
        }
    });
});

// ===== HERO BANNER =====
function updateHero(index) {
    const show = featuredShows[index];
    if (!show) return;

    heroContent.style.animation = "none";
    heroContent.offsetHeight; // force reflow
    heroContent.style.animation = "heroSlideIn 0.8s ease-out";

    if (show.poster) {
        heroBackdrop.style.backgroundImage = `url('${show.poster}')`;
    } else {
        heroBackdrop.style.backgroundImage = show.gradient;
    }

    heroTitle.textContent = show.title;
    heroDescription.textContent = show.synopsis;

    const metaEl = $("hero-meta");
    metaEl.querySelector(".hero-rating").textContent = `${show.rating}% Match`;
    metaEl.querySelector(".hero-year").textContent = show.year;
    metaEl.querySelector(".hero-genre").textContent = show.genre[0];

    const info = typeLabels[show.type];
    heroBadge.textContent = `${info.icon} Featured ${info.label}`;

    // Update indicators
    document.querySelectorAll(".hero-indicator").forEach((ind, i) => {
        ind.classList.toggle("active", i === index);
    });

    // Bind hero buttons
    $("hero-play-btn").onclick = () => openPlayer(show);
    $("hero-info-btn").onclick = () => openModal(show);
}

function initHero() {
    heroIndicators.innerHTML = featuredShows.map((_, i) =>
        `<div class="hero-indicator ${i === 0 ? 'active' : ''}" data-index="${i}"></div>`
    ).join("");

    heroIndicators.addEventListener("click", (e) => {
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
    heroInterval = setInterval(() => {
        heroIndex = (heroIndex + 1) % featuredShows.length;
        updateHero(heroIndex);
    }, 6000);
}

function resetHeroInterval() {
    clearInterval(heroInterval);
    startHeroInterval();
}

// ===== RENDER SHOW CARD =====
function createCard(show) {
    const card = document.createElement("div");
    card.className = "show-card";
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-label", show.title);

    const posterHTML = show.poster
        ? `<img class="card-poster" src="${show.poster}" alt="${show.title}" loading="lazy">`
        : `<div class="card-gradient-poster" style="background:${show.gradient}">${show.title}</div>`;

    const info = typeLabels[show.type];
    const badgeClass = info.badge;

    card.innerHTML = `
        ${posterHTML}
        <span class="card-type-badge ${badgeClass}">${info.label}</span>
        <div class="card-play-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><polygon points="5 3 19 12 5 21 5 3"/></svg>
        </div>
        <div class="card-overlay">
            <div class="card-title">${show.title}</div>
            <div class="card-meta">
                <span class="card-rating">${show.rating}%</span>
                <span class="card-year">${show.year}</span>
                <span class="card-genre">${show.genre[0]}</span>
            </div>
            <div class="card-synopsis">${show.synopsis}</div>
        </div>
    `;

    card.addEventListener("click", () => openModal(show));
    return card;
}

// ===== RENDER CONTENT ROWS =====
function renderContent() {
    contentEl.innerHTML = "";
    categories.forEach(cat => {
        const filtered = shows.filter(cat.filter);
        if (filtered.length === 0) return;
        contentEl.appendChild(createRow(cat.title, filtered));
    });
}

function renderSearchResults(results, query) {
    contentEl.innerHTML = "";
    if (results.length === 0) {
        contentEl.innerHTML = `
            <div class="empty-state">
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                <p>No results found for "${query}"</p>
            </div>`;
        return;
    }
    contentEl.appendChild(createRow(`Search results for "${query}"`, results));
}

function renderFilteredContent(filtered, title) {
    contentEl.innerHTML = "";
    if (filtered.length === 0) {
        contentEl.innerHTML = `<div class="empty-state"><p>No shows in this category</p></div>`;
        return;
    }
    contentEl.appendChild(createRow(title, filtered));
}

function renderMyList() {
    contentEl.innerHTML = "";
    const listShows = shows.filter(s => myList.includes(s.id));
    if (listShows.length === 0) {
        contentEl.innerHTML = `
            <div class="empty-state">
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                <p>Your list is empty. Click the + button on a show to add it!</p>
            </div>`;
        return;
    }
    contentEl.appendChild(createRow("📌 My List", listShows));
}

function createRow(title, showList) {
    const row = document.createElement("section");
    row.className = "content-row";
    row.innerHTML = `
        <div class="row-header">
            <h2 class="row-title">${title}</h2>
            <div class="row-controls">
                <button class="row-btn row-btn-left" aria-label="Scroll left">‹</button>
                <button class="row-btn row-btn-right" aria-label="Scroll right">›</button>
            </div>
        </div>
        <div class="row-carousel"></div>
    `;

    const carousel = row.querySelector(".row-carousel");
    showList.forEach(show => carousel.appendChild(createCard(show)));

    // Carousel controls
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
function openModal(show) {
    const banner = $("modal-banner");
    if (show.poster) {
        banner.style.backgroundImage = `url('${show.poster}')`;
    } else {
        banner.style.backgroundImage = show.gradient;
    }

    $("modal-title").textContent = show.title;
    $("modal-description").textContent = show.synopsis;

    const meta = $("modal-meta");
    meta.querySelector(".modal-rating").textContent = `${show.rating}% Match`;
    meta.querySelector(".modal-year").textContent = show.year;

    const isMovie = show.type === "movie";
    meta.querySelector(".modal-episodes").textContent = isMovie ? "Feature Film" : `${show.episodes} Episodes`;

    // Tags
    const tagsEl = $("modal-tags");
    const info = typeLabels[show.type];
    tagsEl.innerHTML = show.genre.map(g => `<span class="modal-tag">${g}</span>`).join("") +
        `<span class="modal-tag">${info.label}</span>`;

    // Episodes section
    const epSection = $("modal-episodes-section");
    const episodeList = $("episode-list");
    episodeList.innerHTML = "";

    if (isMovie) {
        epSection.querySelector("h3").textContent = "Feature Film";
        const ep = document.createElement("div");
        ep.className = "episode-item";
        ep.innerHTML = `
            <span class="episode-num">▶</span>
            <div class="episode-info">
                <div class="episode-title">Watch Full Movie</div>
                <div class="episode-duration">${90 + Math.floor(Math.random() * 60)}m</div>
            </div>
            <div class="episode-play">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
            </div>
        `;
        ep.addEventListener("click", (e) => { e.stopPropagation(); openPlayer(show); });
        episodeList.appendChild(ep);
    } else {
        epSection.querySelector("h3").textContent = "Episodes";
        for (let i = 1; i <= Math.min(show.episodes, 10); i++) {
            const ep = document.createElement("div");
            ep.className = "episode-item";
            ep.innerHTML = `
                <span class="episode-num">${i}</span>
                <div class="episode-info">
                    <div class="episode-title">Episode ${i}</div>
                    <div class="episode-duration">${25 + Math.floor(Math.random() * 35)}m</div>
                </div>
                <div class="episode-play">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                </div>
            `;
            ep.addEventListener("click", (e) => {
                e.stopPropagation();
                openPlayer(show, i);
            });
            episodeList.appendChild(ep);
        }

        if (show.episodes > 10) {
            const more = document.createElement("p");
            more.style.cssText = "text-align:center;color:var(--text-muted);font-size:13px;padding:12px;";
            more.textContent = `+ ${show.episodes - 10} more episodes`;
            episodeList.appendChild(more);
        }
    }

    // My List button
    const listBtn = $("modal-list-btn");
    const inList = myList.includes(show.id);
    listBtn.classList.toggle("in-list", inList);
    listBtn.innerHTML = inList
        ? `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>`
        : `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`;

    listBtn.onclick = () => toggleMyList(show, listBtn);

    // Play button
    $("modal-play-btn").onclick = () => openPlayer(show);

    // Open modal
    modalOverlay.classList.add("open");
    document.body.style.overflow = "hidden";
}

$("modal-close").addEventListener("click", closeModal);
modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) closeModal();
});

function closeModal() {
    modalOverlay.classList.remove("open");
    document.body.style.overflow = "";
}

// ===== MY LIST =====
function toggleMyList(show, btn) {
    const idx = myList.indexOf(show.id);
    if (idx > -1) {
        myList.splice(idx, 1);
        btn.classList.remove("in-list");
        btn.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`;
        showToast(`Removed "${show.title}" from My List`);
    } else {
        myList.push(show.id);
        btn.classList.add("in-list");
        btn.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>`;
        showToast(`Added "${show.title}" to My List`);
    }
    localStorage.setItem("streamverse-mylist", JSON.stringify(myList));
}

// ===== VIDEO PLAYER =====
function openPlayer(show, episodeNum = 1) {
    closeModal();

    const isMovie = show.type === "movie";
    playerTitle.textContent = isMovie ? show.title : `${show.title} — Episode ${episodeNum}`;

    if (show.video) {
        videoSource.src = show.video;
        videoPlayer.classList.remove("hidden");
        playerNoVideo.classList.add("hidden");
        videoPlayer.load();
        videoPlayer.play().catch(() => { });
    } else {
        videoPlayer.classList.add("hidden");
        playerNoVideo.classList.remove("hidden");
    }

    playerOverlay.classList.add("open");
    document.body.style.overflow = "hidden";
}

$("player-close").addEventListener("click", closePlayer);
playerOverlay.addEventListener("click", (e) => {
    if (e.target === playerOverlay) closePlayer();
});

function closePlayer() {
    playerOverlay.classList.remove("open");
    videoPlayer.pause();
    document.body.style.overflow = "";
}

// ===== TOAST =====
function showToast(message) {
    toastText.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2500);
}

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        if (playerOverlay.classList.contains("open")) closePlayer();
        else if (modalOverlay.classList.contains("open")) closeModal();
    }
    if (e.key === "/" && !searchContainer.classList.contains("open")) {
        e.preventDefault();
        searchContainer.classList.add("open");
        searchInput.focus();
    }
});

// ===== INIT =====
initHero();
renderContent();
