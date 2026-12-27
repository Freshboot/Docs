import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";
import fs from "node:fs";

// Made by gen-api-docs, so it is not there before the first build.
function generated() {
  if (!fs.existsSync("./api/sidebar.ts")) return [];
  const mod = require("./api/sidebar");
  return mod.default ?? mod;
}

const sidebars: SidebarsConfig = { api: generated() };

export default sidebars;
