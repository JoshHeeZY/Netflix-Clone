// ===== DATA LAYER =====
// Two interchangeable sources with the same interface:
//   - TMDBSource: live data through the /api/tmdb proxy
//   - DemoSource: the bundled demo catalog (no API key needed)
//
// Every show is normalized to:
// { key, id, mediaType: "movie"|"tv"|"demo", type: "movie"|"kdrama"|"anime"|"sitcom"|"series",
//   title, genre: [..], genreIds: [..], year, rating, synopsis, poster, backdrop, gradient, video, episodes }

const IMG = "https://image.tmdb.org/t/p/";
const GENRE_ANIMATION = 16;
const GENRE_COMEDY = 35;

// Two-letter region for "where to watch" (e.g. en-US -> US), default US.
const REGION = ((navigator.language || "en-US").split("-")[1] || "US").toUpperCase();

class TMDBSource {
    constructor() {
        this.mode = "tmdb";
        this.genres = {};
        this.cache = new Map();
    }

    async get(path, params = {}) {
        const qs = new URLSearchParams({ path, language: "en-US", ...params });
        const url = `/api/tmdb?${qs}`;
        if (!this.cache.has(url)) {
            const p = fetch(url).then(r => {
                if (!r.ok) throw new Error(`TMDB ${r.status}`);
                return r.json();
            });
            this.cache.set(url, p);
            p.catch(() => this.cache.delete(url));
        }
        return this.cache.get(url);
    }

    // Throws if the proxy/key isn't working, which triggers demo mode.
    async init() {
        const [movie, tv] = await Promise.all([this.get("/genre/movie/list"), this.get("/genre/tv/list")]);
        [...movie.genres, ...tv.genres].forEach(g => { this.genres[g.id] = g.name; });
    }

    normalize(item, fallbackMediaType) {
        const mediaType = item.media_type || fallbackMediaType;
        if (mediaType !== "movie" && mediaType !== "tv") return null;
        const genreIds = item.genre_ids || (item.genres || []).map(g => g.id);
        const lang = item.original_language;

        let type = "movie";
        if (mediaType === "tv") {
            if (lang === "ja" && genreIds.includes(GENRE_ANIMATION)) type = "anime";
            else if (lang === "ko") type = "kdrama";
            else if (genreIds.includes(GENRE_COMEDY)) type = "sitcom";
            else type = "series";
        } else if (lang === "ja" && genreIds.includes(GENRE_ANIMATION)) {
            type = "anime";
        }

        const date = item.release_date || item.first_air_date || "";
        return {
            key: `${mediaType}-${item.id}`,
            id: item.id,
            mediaType,
            type,
            title: item.title || item.name || "Untitled",
            genre: genreIds.map(id => this.genres[id]).filter(Boolean),
            genreIds,
            year: date ? Number(date.slice(0, 4)) : "",
            rating: item.vote_count ? Math.round(item.vote_average * 10) : null,
            synopsis: item.overview || "No description available.",
            poster: item.poster_path ? `${IMG}w342${item.poster_path}` : "",
            backdrop: item.backdrop_path ? `${IMG}w1280${item.backdrop_path}` : "",
            gradient: "linear-gradient(135deg, #1a1a2e, #e94560)"
        };
    }

    async list(path, params = {}, mediaType, pages = 1) {
        const results = await Promise.all(
            Array.from({ length: pages }, (_, i) => this.get(path, { ...params, page: i + 1 }))
        );
        const seen = new Set();
        return results
            .flatMap(r => r.results || [])
            .map(item => this.normalize(item, mediaType))
            .filter(s => s && s.poster && !seen.has(s.key) && seen.add(s.key));
    }

    // ----- Row definitions -----
    rowDefs() {
        return {
            trending: ["🔥 Trending Now", () => this.list("/trending/all/week", {}, null, 2)],
            popularMovies: ["🎬 Popular Movies", () => this.list("/movie/popular", {}, "movie")],
            kdrama: ["🇰🇷 K-Drama", () => this.list("/discover/tv", { with_original_language: "ko", sort_by: "popularity.desc", "vote_count.gte": 50 }, "tv")],
            anime: ["🎌 Anime", () => this.list("/discover/tv", { with_genres: GENRE_ANIMATION, with_original_language: "ja", sort_by: "popularity.desc" }, "tv")],
            sitcoms: ["😂 Sitcoms", () => this.list("/discover/tv", { with_genres: GENRE_COMEDY, with_original_language: "en", sort_by: "popularity.desc", "vote_count.gte": 100 }, "tv")],
            nowPlaying: ["⭐ New in Theaters", () => this.list("/movie/now_playing", {}, "movie")],
            topMovies: ["💜 Top Rated Movies", () => this.list("/movie/top_rated", {}, "movie")],
            upcoming: ["📅 Coming Soon", () => this.list("/movie/upcoming", {}, "movie")],
            topKdrama: ["🏆 Top Rated K-Drama", () => this.list("/discover/tv", { with_original_language: "ko", sort_by: "vote_average.desc", "vote_count.gte": 300 }, "tv")],
            newKdrama: ["🆕 New K-Drama", () => this.list("/discover/tv", { with_original_language: "ko", sort_by: "first_air_date.desc", "vote_count.gte": 10 }, "tv")],
            topAnime: ["🏆 Top Rated Anime", () => this.list("/discover/tv", { with_genres: GENRE_ANIMATION, with_original_language: "ja", sort_by: "vote_average.desc", "vote_count.gte": 300 }, "tv")],
            animeMovies: ["🎥 Anime Movies", () => this.list("/discover/movie", { with_genres: GENRE_ANIMATION, with_original_language: "ja", sort_by: "popularity.desc" }, "movie")],
            topSitcoms: ["🏆 Top Rated Sitcoms", () => this.list("/discover/tv", { with_genres: GENRE_COMEDY, with_original_language: "en", sort_by: "vote_average.desc", "vote_count.gte": 1000 }, "tv")]
        };
    }

    async rows(ids) {
        const defs = this.rowDefs();
        const rows = await Promise.all(ids.map(async id => {
            const [title, load] = defs[id];
            try { return { title, items: await load() }; } catch { return null; }
        }));
        return rows.filter(r => r && r.items.length);
    }

    homeRows() { return this.rows(["trending", "popularMovies", "kdrama", "anime", "sitcoms", "nowPlaying", "topMovies"]); }

    filterRows(filter) {
        const map = {
            movie: ["popularMovies", "nowPlaying", "topMovies", "upcoming"],
            kdrama: ["kdrama", "newKdrama", "topKdrama"],
            anime: ["anime", "topAnime", "animeMovies"],
            sitcom: ["sitcoms", "topSitcoms"]
        };
        return this.rows(map[filter] || []);
    }

    async featured() {
        const items = await this.list("/trending/all/week", {}, null, 1);
        return items.filter(s => s.backdrop).slice(0, 6);
    }

    async search(query) {
        return this.list("/search/multi", { query, include_adult: "false" }, null);
    }

    async recommendations(show) {
        const recs = await this.list(`/${show.mediaType}/${show.id}/recommendations`, {}, show.mediaType);
        return recs.length ? recs : this.list(`/${show.mediaType}/${show.id}/similar`, {}, show.mediaType);
    }

    // Full details: trailer, cast, seasons, runtime, providers, recommendations.
    async details(show) {
        const d = await this.get(`/${show.mediaType}/${show.id}`, {
            append_to_response: "videos,credits,watch/providers,recommendations,similar"
        });
        const full = this.normalize({ ...d, media_type: show.mediaType });

        const videos = (d.videos?.results || []).filter(v => v.site === "YouTube");
        const trailer =
            videos.find(v => v.type === "Trailer" && v.official) ||
            videos.find(v => v.type === "Trailer") ||
            videos.find(v => v.type === "Teaser") ||
            videos[0];

        const region = d["watch/providers"]?.results?.[REGION] || d["watch/providers"]?.results?.US;
        const providerGroup = list => (list || []).map(p => ({
            name: p.provider_name,
            logo: p.logo_path ? `${IMG}w92${p.logo_path}` : ""
        }));

        const recs = [...(d.recommendations?.results || []), ...(d.similar?.results || [])];
        const seen = new Set([full.key]);
        const recommendations = recs
            .map(r => this.normalize(r, show.mediaType))
            .filter(s => s && s.poster && !seen.has(s.key) && seen.add(s.key))
            .slice(0, 12);

        return {
            show: full,
            trailerKey: trailer ? trailer.key : null,
            runtime: d.runtime || (d.episode_run_time || [])[0] || null,
            seasons: (d.seasons || [])
                .filter(s => s.season_number > 0)
                .map(s => ({
                    name: s.name,
                    episodes: s.episode_count,
                    year: (s.air_date || "").slice(0, 4),
                    poster: s.poster_path ? `${IMG}w185${s.poster_path}` : ""
                })),
            numberOfEpisodes: d.number_of_episodes || null,
            cast: (d.credits?.cast || []).slice(0, 6).map(c => c.name),
            providers: region ? {
                link: region.link,
                stream: providerGroup(region.flatrate),
                rent: providerGroup(region.rent),
                buy: providerGroup(region.buy)
            } : null,
            recommendations
        };
    }
}

class DemoSource {
    constructor(shows) {
        this.mode = "demo";
        this.shows = shows.map(s => ({
            ...s,
            key: `demo-${s.id}`,
            mediaType: "demo",
            backdrop: s.poster
        }));
    }

    async init() { }

    async homeRows() {
        const defs = [
            ["🔥 Trending Now", s => s.rating >= 93],
            ["🎬 Movies", s => s.type === "movie"],
            ["🇰🇷 K-Drama", s => s.type === "kdrama"],
            ["🎌 Anime", s => s.type === "anime"],
            ["😂 Sitcoms", s => s.type === "sitcom"],
            ["⭐ New Releases", s => s.year >= 2025],
            ["💜 Top Rated", s => s.rating >= 92]
        ];
        return defs.map(([title, f]) => ({ title, items: this.shows.filter(f) })).filter(r => r.items.length);
    }

    async filterRows(filter) {
        const items = this.shows.filter(s => s.type === filter);
        return items.length ? [{ title: `${typeLabels[filter].icon} ${typeLabels[filter].label} Collection`, items }] : [];
    }

    async featured() { return this.shows.filter(s => s.featured); }

    async search(query) {
        const q = query.toLowerCase();
        return this.shows.filter(s =>
            s.title.toLowerCase().includes(q) ||
            s.genre.some(g => g.toLowerCase().includes(q)) ||
            s.type.includes(q)
        );
    }

    // Simple content-based recommender: rank by shared genres, then type, then rating.
    async recommendations(show) {
        return this.shows
            .filter(s => s.key !== show.key)
            .map(s => ({
                s,
                score: s.genre.filter(g => show.genre.includes(g)).length * 2 + (s.type === show.type ? 1 : 0)
            }))
            .filter(x => x.score > 0)
            .sort((a, b) => b.score - a.score || b.s.rating - a.s.rating)
            .map(x => x.s)
            .slice(0, 12);
    }

    async details(show) {
        return {
            show,
            trailerKey: null,
            runtime: null,
            seasons: [],
            numberOfEpisodes: show.episodes || null,
            cast: [],
            providers: null,
            recommendations: await this.recommendations(show)
        };
    }
}
