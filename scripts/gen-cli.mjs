// Makes docs/automate/command-line.md from the help of the freshboot tool, so it
// can't drift from what the tool does.
//   npm run gen-cli                        builds the tool from ../Freshboot
//   npm run gen-cli -- <app repo folder>   builds it from another folder
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const app = resolve(process.argv[2] ?? join(root, "..", "Freshboot"));
const out = join(root, "docs", "automate", "command-line.md");

const work = mkdtempSync(join(tmpdir(), "freshboot-cli-"));
const tool = join(work, "freshboot");
execFileSync("go", ["build", "-o", tool, "./cmd/freshboot"], {
  cwd: join(app, "go"),
  stdio: "inherit",
});
const help = (...args) =>
  execFileSync(tool, ["help", ...args], { encoding: "utf8" });

/** The names under one heading of the help, like "Available Commands:". */
function commandsUnder(text, heading) {
  const lines = text.split("\n");
  const names = [];
  for (let i = lines.indexOf(heading) + 1; i > 0 && lines[i]; i++) {
    names.push(lines[i].trim().split(/\s+/)[0]);
  }
  return names;
}

/** Text that is shown as it is, outside of code. */
const plain = (text) =>
  text.replaceAll("<", "&lt;").replaceAll(/[\u2013\u2014]/g, "-");
const block = (lang, text) => ["```" + lang, text, "```", ""];

/** One part of a help text: the lines after its heading up to an empty one. */
function part(text, heading) {
  const lines = text.split("\n");
  const start = lines.indexOf(heading);
  if (start < 0) return "";
  const found = [];
  for (let i = start + 1; i < lines.length && lines[i]; i++) {
    found.push(lines[i].replace(/^ {2}/, ""));
  }
  return found.join("\n");
}

function command(path, level) {
  const text = help(...path);
  const about = text.slice(0, text.indexOf("\nUsage:")).trim();
  const flags = part(text, "Flags:")
    .split("\n")
    .filter((line) => !/^\s*-h, --help\s/.test(line))
    .join("\n");
  const lines = [`${"#".repeat(level)} freshboot ${path.join(" ")}`, ""];
  lines.push(plain(about), "");
  lines.push(...block("txt", part(text, "Usage:").split("\n")[0]));
  const examples = part(text, "Examples:");
  if (examples) lines.push(...block("bash", examples));
  if (flags.trim()) lines.push("Options:", "", ...block("txt", flags));
  for (const sub of commandsUnder(text, "Available Commands:")) {
    lines.push(...command([...path, sub], level + 1));
  }
  return lines;
}

const top = help();
const groups = ["Test apps:", "Use machines:", "The server:"];
const page = [
  "---",
  'title: "Command line tool"',
  "---",
  "",
  "<!-- Made by scripts/gen-cli.mjs from the help of the tool. Do not edit. -->",
  "",
  "# Command line tool",
  "",
  "The `freshboot` command does from a terminal or CI what the app does in the browser.",
  "",
  "## Get it",
  "",
  "Your server has it for Linux, macOS and Windows at `/downloads`, so it always fits your server. On Linux:",
  "",
  ...block(
    "bash",
    [
      "curl -fsSL https://freshboot.example.com/downloads/freshboot-linux-amd64 -o freshboot",
      "chmod +x freshboot",
      "sudo mv freshboot /usr/local/bin/",
    ].join("\n"),
  ),
  "The other files are `freshboot-linux-arm64`, `freshboot-darwin-amd64`, `freshboot-darwin-arm64`, `freshboot-windows-amd64.exe` and `freshboot-windows-arm64.exe`.",
  "",
  "## Sign in",
  "",
  ...block("bash", "freshboot login https://freshboot.example.com"),
  "It opens a page where you approve this computer. In CI nothing signs in: set `FRESHBOOT_URL` to the address of your server and `FRESHBOOT_TOKEN` to an API key.",
  "",
  "## Exit codes",
  "",
  "`freshboot test --wait` ends with one of these:",
  "",
  "| Code | What |",
  "| --- | --- |",
  "| 0 | Every machine opened the app |",
  "| 1 | Anything else |",
  "| 2 | A mistake in the command |",
  "| 3 | An install failed |",
  "| 4 | The app crashed |",
  "| 5 | Timed out |",
  "| 6 | The server or a machine had a problem |",
  "| 7 | No window was seen |",
  "| 130 | Stopped |",
  "",
  "Add `--json` to any command for output a script can read.",
  "",
];
for (const group of groups) {
  page.push(`## ${group.slice(0, -1)}`, "");
  for (const name of commandsUnder(top, group)) {
    page.push(...command([name], 3));
  }
}
rmSync(work, { recursive: true, force: true });
writeFileSync(out, page.join("\n"));
console.log(`Wrote ${out}`);
