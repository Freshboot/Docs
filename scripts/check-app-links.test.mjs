import assert from "node:assert/strict";
import test from "node:test";
import { missing, pages } from "./check-app-links.mjs";

test("finds pages by file name and by slug", () => {
  const site = pages();
  assert.ok(site.has("start/install"));
  assert.ok(site.has("intro"));
});

test("names the links that lead nowhere", () => {
  const site = new Map([["start/install", new Set(["next"])]]);
  assert.deepEqual(
    missing(
      [
        "",
        "start/install/",
        "start/install/#next",
        "start/install/#gone",
        "start/gone/",
      ],
      site,
    ),
    ["start/install/#gone", "start/gone/"],
  );
});
