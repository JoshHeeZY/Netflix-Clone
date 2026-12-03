// ===== TMDB PROXY =====
// Serverless function (Vercel: /api/tmdb) that forwards read-only requests to
// the TMDB API so the API key never reaches the browser.
//
// Usage from the frontend:  /api/tmdb?path=/trending/all/week&page=1
//
// Set TMDB_API_KEY to either a v3 API key or a v4 "API Read Access Token".

const TMDB_BASE = "https://api.themoviedb.org/3";

// Only allow the read-only endpoints the app actually uses.
const ALLOWED_PATH = /^\/(trending|movie|tv|discover|search|genre|configuration)(\/[a-z0-9_]+)*\/?$/i;

function send(res, status, body, extraHeaders = {}) {
    res.statusCode = status;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    for (const [k, v] of Object.entries(extraHeaders)) res.setHeader(k, v);
    res.end(typeof body === "string" ? body : JSON.stringify(body));
}

module.exports = async function handler(req, res) {
    if (req.method !== "GET") {
        return send(res, 405, { error: "Method not allowed" });
    }

    const apiKey = (process.env.TMDB_API_KEY || "").trim();
    if (!apiKey) {
        return send(res, 503, { error: "TMDB_API_KEY is not configured on the server" });
    }

    const url = new URL(req.url, "http://localhost");
    const path = url.searchParams.get("path") || "";
    if (!ALLOWED_PATH.test(path)) {
        return send(res, 400, { error: "Path not allowed" });
    }

    const upstream = new URL(TMDB_BASE + path);
    for (const [k, v] of url.searchParams) {
        if (k !== "path" && k !== "api_key") upstream.searchParams.set(k, v);
    }

    // v4 read tokens are JWTs (start with "eyJ"); anything else is a v3 key.
    const headers = { Accept: "application/json" };
    if (apiKey.startsWith("eyJ")) {
        headers.Authorization = `Bearer ${apiKey}`;
    } else {
        upstream.searchParams.set("api_key", apiKey);
    }

    try {
        const r = await fetch(upstream, { headers });
        const text = await r.text();
        return send(res, r.status, text, r.ok
            ? { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" }
            : {});
    } catch (err) {
        return send(res, 502, { error: "Could not reach TMDB" });
    }
};
