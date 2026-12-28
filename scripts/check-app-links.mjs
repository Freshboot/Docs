#!/usr/bin/env node
// Checks that every docs page the app links to is here: its help buttons
// (src/ui/lib/docs-pages.json) and the links in its README.
//   node scripts/check-app-links.mjs ../Freshboot
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const DOCS = fileURLToPath(new URL("../docs", import.meta.url));

// The same way Docusaurus names a heading, for plain headings.
const headingId = (text) =>
  text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s_-]/gu, "")
    .replace(/\s/g, "-");

// Every page of the site as "start/install", with the anchors it has.
export function pages(dir = DOCS) {
  const found = new Map();
  for (const file of fs.readdirSync(dir, { recursive: true })) {
    if (!/\.mdx?$/.test(file)) continue;
    const text = fs.readFileSync(path.join(dir, file), "utf8");
    const slug = /^---\n(?:.*\n)*?slug: *\/?(\S*)\n(?:.*\n)*?---/.exec(text);
    const name = file.split(path.sep).join("/");
    const address = slug
      ? slug[1]
      : name.replace(/\.mdx?$/, "").replace(/(^|\/)index$/, "");
    const ids = new Set();
    for (const [, heading] of text.matchAll(/^#{2,6} +(.+)$/gm)) {
      const own = /\{#([\w-]+)\}\s*$/.exec(heading);
      ids.add(own ? own[1] : headingId(heading.trim()));
    }
    found.set(address.replace(/\/$/, ""), ids);
  }
  return found;
}

// The addresses that lead nowhere, out of "start/install/#compose" and such.
export function missing(links, site = pages()) {
  return links.filter((link) => {
    const [page, anchor] = link.split("#");
    const address = page.replace(/\/$/, "");
    // The front of docs.freshboot.site redirects to the first page.
    if (address === "") return false;
    const ids = site.get(address);
    return !ids || (anchor !== undefined && !ids.has(anchor));
  });
}

export function appLinks(app) {
  const read = (file) => fs.readFileSync(path.join(app, file), "utf8");
  const help = Object.values(JSON.parse(read("src/ui/lib/docs-pages.json")));
  const readme = [
    ...read("README.md").matchAll(
      /https:\/\/docs\.freshboot\.site\/([\w/#-]*)/g,
    ),
  ].map((match) => match[1]);
  return [...new Set([...help, ...readme])];
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const links = appLinks(process.argv[2] ?? "../Freshboot");
  const bad = missing(links);
  if (bad.length) {
    console.error(
      bad
        .map((link) => `The app links to a page that is not here: ${link}`)
        .join("\n"),
    );
    process.exit(1);
  }
  console.log(`${links.length} links of the app lead to pages`);
}
