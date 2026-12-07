// Local QA server with clean-URL handling equivalent to a static Pages host.
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

const exportDirectory = process.env.STATIC_PREVIEW_DIR || "out";
if (!/^out(?:\.previous-\d+)?$/.test(exportDirectory)) throw new Error("Preview only serves managed exports");
const root = fileURLToPath(new URL(`../${exportDirectory}/`, import.meta.url));
const port = Number(process.env.STATIC_PREVIEW_PORT || "3001");
if (!Number.isInteger(port) || port < 1024 || port > 65535) throw new Error("Invalid local preview port");
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".txt": "text/plain; charset=utf-8", ".xml": "application/xml", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".avif": "image/avif", ".woff2": "font/woff2" };

createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
    const target = resolve(root, `.${pathname}`);
    if (!target.startsWith(root.slice(0, -1) + "/") && target !== root.slice(0, -1)) { response.writeHead(403).end(); return; }
    for (const path of [target, `${target}.html`, join(target, "index.html")]) {
      if ((await stat(path).catch(() => null))?.isFile()) {
        const body = await readFile(path);
        const type = types[extname(path)] || "application/octet-stream";
        // Model text compression on a CDN; use the same setting for before/after lab runs.
        const compressed = process.env.STATIC_PREVIEW_COMPRESSION === "gzip" && /(?:text\/|javascript|json|xml|svg)/.test(type) && /\bgzip\b/.test(request.headers["accept-encoding"] || "");
        response.writeHead(200, { "Content-Type": type, "Vary": "Accept-Encoding", ...(compressed ? { "Content-Encoding": "gzip" } : {}) });
        response.end(compressed ? gzipSync(body) : body);
        return;
      }
    }
    response.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
    response.end(await readFile(join(root, "404.html")));
  } catch { response.writeHead(400).end(); }
}).listen(port, "127.0.0.1", () => console.log(`Static preview: http://127.0.0.1:${port} (compression: ${process.env.STATIC_PREVIEW_COMPRESSION || "none"})`));
