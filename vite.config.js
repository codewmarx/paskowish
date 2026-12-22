import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";

// Apple intermittently redirects browser/mobile requests to its musics://
// scheme, so metadata calls use this same-origin proxy (prod: api/itunes/).
const ITUNES_ORIGIN = "https://itunes.apple.com";
const PROXY_USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const BROWSER_ONLY_HEADERS = [
  "origin",
  "referer",
  "sec-fetch-site",
  "sec-fetch-mode",
  "sec-fetch-dest",
  "sec-ch-ua",
  "sec-ch-ua-mobile",
  "sec-ch-ua-platform",
];

const itunesProxy = {
  "/api/itunes": {
    target: ITUNES_ORIGIN,
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/api\/itunes/, ""),
    configure: (proxy) => {
      proxy.on("proxyReq", (proxyReq) => {
        for (const header of BROWSER_ONLY_HEADERS) {
          proxyReq.removeHeader(header);
        }
        proxyReq.setHeader("user-agent", PROXY_USER_AGENT);
        proxyReq.setHeader("accept", "application/json");
      });
    },
  },
};

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  server: {
    proxy: itunesProxy,
  },
  preview: {
    proxy: itunesProxy,
  },
});
