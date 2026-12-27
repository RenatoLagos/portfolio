import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import CompressionPlugin from "vite-plugin-compression";

// https://astro.build/config
export default defineConfig({
    site: "https://renatolagos.vercel.app",
    integrations: [react(), sitemap()],
    vite: {
        plugins: [CompressionPlugin()],
    },
});
