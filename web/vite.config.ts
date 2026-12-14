import { defineConfig } from "vite";
// Geliştirmede /api istekleri yerel YZ sunucusuna (server/plan.mjs, varsayılan 3000) gider. Yayında bunu Caddy yapar.
export default defineConfig({ base: "./", server: { proxy: { "/api": "http://127.0.0.1:3000" } } });
