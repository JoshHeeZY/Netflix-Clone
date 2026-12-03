# StreamVerse 🎬

A movie & TV **discovery** web app for Movies, K-Drama, Anime and Sitcoms: browse real, up-to-date titles, watch official trailers, see where each title is streaming, and get personalized recommendations. Built with plain HTML, CSS and JavaScript, powered by the [TMDB API](https://www.themoviedb.org/).

> StreamVerse doesn't host or stream full movies. It plays official trailers (YouTube embeds) and links to the services where you can legally watch each title.

## ✨ Features

- **Real catalog from TMDB**: trending titles, popular and top-rated movies, K-Drama, anime and sitcoms, with real posters and backdrops
- **Official trailers** in the built-in player (privacy-enhanced YouTube embeds)
- **Where to Watch**: streaming, rent and buy options for your region (data by JustWatch)
- **Recommendations**:
  - "More Like This" in every detail view
  - "Because you liked …" rows on Home, based on your My List
- **Rich detail view**: cast, runtime, seasons, genres and match score
- **Live search** across all movies and TV shows (debounced)
- **My List** saved in localStorage
- **Hero banner** with auto-rotating trending titles
- **Demo mode**: with no API key, the app falls back to the bundled sample catalog, so it always runs
- **API key stays server-side** behind a tiny proxy (`api/tmdb.js`)
- Responsive, keyboard friendly (`/` to search, `Esc` to close)

## 🚀 Getting Started

**Requirements:** Node.js 18+ (no npm packages needed)

1. Get a free TMDB key: create an account, then go to **Settings → API** at <https://www.themoviedb.org/settings/api>. Either the *API Key* or the *API Read Access Token* works.
2. Clone and configure:

   ```bash
   git clone https://github.com/JoshHeeZY/Netflix-Clone.git
   cd Netflix-Clone
   cp .env.example .env   # then paste your key into .env
   ```

3. Run it:

   ```bash
   npm start
   ```

   Open <http://localhost:3000>.

Without a key, or when opening `index.html` directly, the app runs in **demo mode** with the sample catalog.

## ☁️ Deploying (Vercel)

The project is ready for [Vercel](https://vercel.com) with zero config: static files are served as-is, and `api/tmdb.js` becomes a serverless function.

1. Import the repo in Vercel (framework preset: **Other**)
2. Add an environment variable `TMDB_API_KEY` with your key
3. Deploy

## 🛠 Tech Stack

- **HTML5, CSS3, vanilla JavaScript**: no frameworks, no build step
- **TMDB API** for titles, images, trailers, recommendations and watch providers
- **Node.js serverless function** (`api/tmdb.js`) as an API-key proxy, with path allow-listing and CDN caching
- **Google Fonts (Inter)**

## 📂 Project Structure

```
├── index.html            # Main page
├── styles.css            # All styling
├── js/
│   ├── data.js           # Data layer: TMDBSource + DemoSource (same interface)
│   ├── app.js            # UI: hero, rows, modal, player, search, My List
│   └── demo-catalog.js   # Sample catalog used in demo mode
├── api/
│   └── tmdb.js           # Serverless proxy that keeps the API key secret
├── server.js             # Zero-dependency local dev server
├── images/               # Demo-mode poster images
└── videos/               # Optional: your own video files for demo titles
```

## 🗺 Roadmap

- [ ] Own recommendation model (Python + FastAPI): content-based plus collaborative filtering trained on MovieLens
- [ ] User accounts and ratings
- [ ] Public-domain full-length films (e.g. Internet Archive, Blender open movies)

## 🙏 Attribution

This product uses the TMDB API but is not endorsed or certified by TMDB. Streaming availability data is provided by JustWatch. All movie and TV metadata, images and trailers belong to their respective owners.

## 📄 License

MIT
