import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

/** The engine is imported after React has rendered; this makes the browser download it right away. */
const preloadEngine: Plugin = {
  name: "preload-engine",
  transformIndexHtml: {
    order: "post",
    handler(_html, { bundle }) {
      const file = Object.keys(bundle ?? {}).find((name) => /gameEngine.*\.js$/.test(name));
      return file ? [{ tag: "link", attrs: { rel: "modulepreload", crossorigin: true, href: `./${file}` }, injectTo: "head" }] : [];
    },
  },
};

// base "./" keeps the build working from any sub-path (GitHub Pages, Netlify, a folder, ...)
export default defineConfig({
  base: "./",
  plugins: [react(), preloadEngine],
  build: { chunkSizeWarningLimit: 3000 },
});
