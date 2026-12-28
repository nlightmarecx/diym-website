// GitHub Pages answers unknown paths with 404.html and a "not found" status.
// Visitors still get the app, but search engines may leave such pages out.
// So every page address also gets its own copy of index.html (studio.html
// answers /studio), which GitHub Pages serves with a normal 200 status.
import { copyFileSync, mkdirSync } from "node:fs";

import { PROJECTS } from "../src/constants/studio.js";

// Keep in step with the routes in src/App.jsx.
const pages = [
  "studio",
  "services",
  "government",
  "contact",
  "island",
  "about",
];

for (const name of [...pages, "404"]) {
  copyFileSync("dist/index.html", `dist/${name}.html`);
}
// Projects is a folder, because every project has a page inside it.
mkdirSync("dist/projects", { recursive: true });
for (const name of ["index", ...PROJECTS.map((p) => p.id)]) {
  copyFileSync("dist/index.html", `dist/projects/${name}.html`);
}
console.log(
  `dist: wrote ${pages.length + 1 + PROJECTS.length} page copies and 404.html for GitHub Pages`,
);
