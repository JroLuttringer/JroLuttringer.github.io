import { readdirSync } from "node:fs";
import { defineConfig } from "@solidjs/start/config";

// One static page per file in src/routes (index.tsx -> /, tools.tsx -> /tools...).
const routes = readdirSync("src/routes")
    .filter((file) => file.endsWith(".tsx") && !file.startsWith("["))
    .map((file) => "/" + file.replace(/\.tsx$/, "").replace(/^index$/, ""));

// Former pages, now sections of another one. Their addresses keep working.
const redirects = {
    "/projects": "/research#projects",
    "/presentations": "/research#presentations",
    "/awards": "/research#awards",
    "/courses": "/teaching#courses",
    "/mentoring": "/research#students",
    "/experience": "/about#experience",
    "/activities": "/about#activities",
};

// Fully static site for GitHub Pages: every route is rendered to an HTML file
// at build time (SSR is only used during the build, there is no server).
export default defineConfig({
    ssr: true,
    server: {
        preset: "github-pages",
        routeRules: Object.fromEntries(
            Object.entries(redirects).map(([from, to]) => [from, { redirect: to }]),
        ),
        prerender: {
            routes: [...routes, ...Object.keys(redirects)],
            // Emit publications.html rather than publications/index.html, so
            // that GitHub Pages serves /publications directly (no redirect).
            autoSubfolderIndex: false,
            failOnError: true,
        },
    },
});
