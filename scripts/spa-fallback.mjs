// GitHub Pages answers unknown paths with 404.html and a "not found" status.
// Visitors still get the app, but search engines may leave such pages out.
// So every page address also gets its own copy of index.html (studio.html
// answers /studio), which GitHub Pages serves with a normal 200 status.
import { copyFileSync } from "node:fs";

// Keep in step with the routes in src/App.jsx.
const pages = [
  "studio",
  "services",
  "projects",
  "government",
  "contact",
  "island",
  "about",
];

for (const name of [...pages, "404"]) {
  copyFileSync("dist/index.html", `dist/${name}.html`);
}
console.log(
  `dist: wrote ${pages.length} page copies and 404.html for GitHub Pages`,
);
