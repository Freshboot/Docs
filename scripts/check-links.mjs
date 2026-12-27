#!/usr/bin/env node
// Docusaurus checks page links and anchors. This checks the rest: every local
// address in the built HTML, like pictures and icons, must be a real file.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const build = fileURLToPath(new URL("../build", import.meta.url));
const OURS = /^https:\/\/(docs\.)?freshboot\.site/;

const isFile = (file) => fs.existsSync(file) && fs.statSync(file).isFile();

const pages = fs
  .readdirSync(build, { recursive: true })
  .filter((file) => file.endsWith(".html"));
const bad = new Set();
for (const page of pages) {
  const html = fs.readFileSync(path.join(build, page), "utf8");
  const base = new URL(
    page.split(path.sep).join("/"),
    "https://build.invalid/",
  );
  // The minifier drops quotes where it can.
  for (const [, quoted, plain] of html.matchAll(
    /\s(?:href|src|content)=(?:"([^"]*)"|([^\s">]+))/g,
  )) {
    const value = quoted ?? plain;
    if (!/^(\/(?!\/)|\.{1,2}\/|https:\/\/(docs\.)?freshboot\.site)/.test(value))
      continue;
    const url = new URL(value.replace(OURS, "") || "/", base);
    // The canonical link of the error page points at itself.
    if (url.pathname === "/404.html/") continue;
    const file = path.join(build, decodeURIComponent(url.pathname));
    if (!isFile(file) && !isFile(path.join(file, "index.html")))
      bad.add(`${page}: ${value}`);
  }
}
if (bad.size) {
  console.error([...bad].join("\n"));
  process.exit(1);
}
console.log(`links checked in ${pages.length} pages`);
