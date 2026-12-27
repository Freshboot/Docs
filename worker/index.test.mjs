import assert from "node:assert/strict";
import test from "node:test";
import worker from "./index.js";

const env = { ASSETS: { fetch: () => new Response("asset") } };
const get = (url) => worker.fetch(new Request(url), env);

test("the docs host starts at the docs", async () => {
  const res = await get("https://docs.freshboot.site/");
  assert.equal(res.status, 301);
  assert.equal(
    res.headers.get("location"),
    "https://docs.freshboot.site/intro/",
  );
});

test("the main host starts at the home page", async () => {
  const res = await get("https://freshboot.site/");
  assert.equal(await res.text(), "asset");
});

test("other pages are served as they are", async () => {
  const res = await get("https://docs.freshboot.site/install/docker/");
  assert.equal(await res.text(), "asset");
});
