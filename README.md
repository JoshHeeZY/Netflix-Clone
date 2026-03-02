# StreamVerse — Netflix Clone 🎬

A premium, Netflix-inspired streaming web app built with pure HTML, CSS, and JavaScript. Features K-Drama, Anime, Movies, and Sitcoms with a stunning dark UI, smooth animations, and a built-in video player.

![StreamVerse](https://img.shields.io/badge/StreamVerse-Netflix_Clone-E50914?style=for-the-badge&logo=netflix&logoColor=white)

## ✨ Features

- **22 shows** across 4 categories: Movies, K-Drama, Anime, Sitcoms
- **Hero banner** with auto-rotating featured content
- **Horizontal carousels** with smooth scrolling
- **Card hover animations** with scale, glow, and info overlay
- **Detail modal** with show info, genre tags, and episode list
- **Built-in HTML5 video player** — drop your own videos in `videos/`
- **Search** with real-time filtering across titles and genres
- **My List** with localStorage persistence
- **Fully responsive** — works on desktop, tablet, and mobile
- **Keyboard shortcuts** — `Esc` to close, `/` to search

## 🚀 Getting Started

1. Clone the repo:
   ```bash
   git clone https://github.com/JoshHeeZY/Netflix-Clone.git
   cd Netflix-Clone
   ```

2. Open `index.html` in your browser, or use a local server:
   ```bash
   npx serve .
   ```

3. To add your own videos:
   - Drop `.mp4` or `.webm` files into the `videos/` folder
   - Update the `video` field in the show catalog in `app.js`

## 🛠 Tech Stack

- **HTML5** — Semantic structure
- **CSS3** — Dark theme, glassmorphism, animations, responsive
- **Vanilla JavaScript** — No frameworks, no dependencies
- **Google Fonts** (Inter) — Premium typography

## 📂 Project Structure

```
├── index.html       # Main page
├── styles.css       # All styling
├── app.js           # App logic & show catalog
├── images/          # Poster images
└── videos/          # Your video files (add .mp4/.webm here)
```

## 📄 License

MIT — feel free to use however you like!
