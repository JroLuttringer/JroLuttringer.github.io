import { readdirSync } from "node:fs";
import { defineConfig } from "@solidjs/start/config";

// One static page per file in src/routes (index.tsx -> /, tools.tsx -> /tools...).
const routes = readdirSync("src/routes")
    .filter((file) => file.endsWith(".tsx") && !file.startsWith("["))
    .map((file) => "/" + file.replace(/\.tsx$/, "").replace(/^index$/, ""));

// Fully static site for GitHub Pages: every route is rendered to an HTML file
// at build time (SSR is only used during the build, there is no server).
export default defineConfig({
    ssr: true,
    server: {
        preset: "github-pages",
        prerender: {
            routes,
            // Emit publications.html rather than publications/index.html, so
            // that GitHub Pages serves /publications directly (no redirect).
            autoSubfolderIndex: false,
            failOnError: true,
        },
    },
});
