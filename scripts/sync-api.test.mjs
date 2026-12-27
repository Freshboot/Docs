import assert from "node:assert/strict";
import test from "node:test";
import { clean } from "./sync-api.mjs";

const spec = {
  openapi: "3.1.0",
  info: { title: "freshboot", version: "0.1.0" },
  paths: { "/api/v1/tests": { get: { summary: "Tests \u2014 all" } } },
};

test("keeps the paths, sets the title and drops long dashes", () => {
  const out = JSON.parse(clean(JSON.stringify(spec)));
  assert.equal(out.info.title, "Freshboot API");
  assert.equal(out.paths["/api/v1/tests"].get.summary, "Tests - all");
});

test("refuses other JSON and web pages", () => {
  assert.throws(() => clean('{"message":"Not Found"}'), /not an OpenAPI/);
  assert.throws(() => clean("<!doctype html>"));
});
