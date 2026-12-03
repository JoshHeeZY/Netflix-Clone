// ===== LOCAL DEV SERVER =====
// Zero-dependency server: serves the static site and the /api/tmdb proxy.
// Run with:  npm start   (reads TMDB_API_KEY from .env or the environment)

const http = require("http");
const fs = require("fs");
const path = require("path");
const tmdbHandler = require("./api/tmdb");

const ROOT = __dirname;
const PORT = Number(process.env.PORT) || 3000;

// Minimal .env loader (KEY=value lines; existing env vars win).
const envFile = path.join(ROOT, ".env");
if (fs.existsSync(envFile)) {
    for (const line of fs.readFileSync(envFile, "utf8").split(/\r?\n/)) {
        const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/i);
        if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
    }
}

const MIME = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".svg": "image/svg+xml",
    ".mp4": "video/mp4",
    ".webm": "video/webm"
};

// Never serve server-side files or secrets.
const BLOCKED = /^\/(\.env|\.git|api\/|server\.js|package\.json|node_modules)/;

http.createServer((req, res) => {
    const urlPath = decodeURIComponent(new URL(req.url, "http://localhost").pathname);

    if (urlPath === "/api/tmdb") return tmdbHandler(req, res);

    const filePath = path.join(ROOT, urlPath === "/" ? "index.html" : urlPath);
    if (!filePath.startsWith(ROOT + path.sep) || BLOCKED.test(urlPath)) {
        res.statusCode = 404;
        return res.end("Not found");
    }

    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.statusCode = 404;
            return res.end("Not found");
        }
        res.setHeader("Content-Type", MIME[path.extname(filePath)] || "application/octet-stream");
        res.end(data);
    });
}).listen(PORT, () => {
    const keyState = process.env.TMDB_API_KEY ? "TMDB key loaded" : "no TMDB key - running in demo mode";
    console.log(`StreamVerse running at http://localhost:${PORT} (${keyState})`);
});
