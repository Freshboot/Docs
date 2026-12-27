#!/usr/bin/env node
// Copies the app's OpenAPI file into openapi/, where the API reference is made
// from it. By default from the main branch on GitHub.
//   npm run sync-api
//   npm run sync-api -- ../Freshboot/openapi.json
//   npm run sync-api -- http://localhost:8400/api/v1/openapi.json
import fs from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";

const SOURCE =
  "https://raw.githubusercontent.com/Freshboot/Freshboot/main/openapi.json";
const TARGET = fileURLToPath(
  new URL("../openapi/freshboot.json", import.meta.url),
);

export async function read(source) {
  if (!/^https?:\/\//.test(source)) return fs.readFileSync(source, "utf8");
  const res = await fetch(source, { signal: AbortSignal.timeout(30000) });
  if (!res.ok) throw new Error(`${source} returned ${res.status}`);
  return res.text();
}

// Returns the file to write, or throws if this is not an OpenAPI file.
export function clean(text) {
  const spec = JSON.parse(text);
  if (!/^3\./.test(spec.openapi) || !spec.info?.title || !spec.paths) {
    throw new Error("not an OpenAPI 3 file");
  }
  // The page address comes from the title, and the site links to it.
  spec.info.title = "Freshboot API";
  // The repo has no long dashes, whatever the app wrote.
  const json = JSON.stringify(spec, null, 2).replace(/[\u2013\u2014]/g, "-");
  return `${json}\n`;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const source = process.argv[2] ?? SOURCE;
  try {
    const out = clean(await read(source));
    fs.writeFileSync(TARGET, out);
    console.log(
      `${Object.keys(JSON.parse(out).paths).length} paths from ${source}`,
    );
  } catch (err) {
    console.error(`sync-api: ${err.message}`);
    process.exit(1);
  }
}
