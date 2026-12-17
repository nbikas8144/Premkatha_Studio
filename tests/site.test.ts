import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { gallery, portfolio, slides, films } from "../lib/media";
import { events, nav, packages } from "../lib/studio";

test("all public pages and locally configured media exist", () => {
  for (const [path] of nav)
    assert.ok(existsSync("app" + (path === "/" ? "" : path) + "/page.tsx"), path);
  for (const item of [...gallery, ...slides, ...films.map((f) => f.poster)]) {
    assert.ok(item.alt);
    assert.ok(existsSync("public" + item.src), item.src);
    if (item.src.startsWith("/preview/")) assert.equal(item.preview, true);
  }
  for (const film of films) {
    if (film.youtubeId) assert.match(film.youtubeId, /^[\w-]{11}$/);
    else assert.ok(film.file && existsSync("public" + film.file));
  }
  for (const images of [gallery, portfolio])
    assert.equal(new Set(images.map((photo) => photo.category)).size, 5);
});

test("preserves package prices, team sizes and Gold-only drone coverage", () => {
  assert.deepEqual(
    packages.map((item) => item.price),
    [15000, 30000, 50000],
  );
  assert.deepEqual(
    packages.filter((item) => item.features.some((f) => f === "Drone coverage")).map((item) => item.id),
    ["gold"],
  );
  assert.ok(packages[2].features.includes("Day 3 · Team 2 + 2 + 1D"));
});

test("an approved configuration generates absolute canonicals, sitemap and rate labels", async () => {
  // Only this test worker sees the reserved domain and fictional test number.
  process.env.STUDIO_URL = "https://studio.example.invalid/";
  process.env.STUDIO_WHATSAPP = "12025550100";
  process.env.VERCEL_ENV = "production";
  process.env.ALLOW_INDEXING = "true";
  process.env.SERVICE_COVERAGE = "both";
  const { priceFor, inclusion, contacts } = await import("../lib/config");
  const { seo } = await import("../lib/seo");
  const { default: sitemap } = await import("../app/sitemap");
  const { default: robots } = await import("../app/robots");
  assert.equal(contacts.whatsapp, "12025550100");
  assert.equal(inclusion, "Photography & videography");
  assert.deepEqual(
    events.map((event) => priceFor(event.id)),
    [2599, 3000, 3000, 3000, 3000],
  );
  assert.equal(robots().sitemap, "https://studio.example.invalid/sitemap.xml");
  assert.deepEqual(
    sitemap().map((entry) => entry.url),
    nav.map(([href]) => "https://studio.example.invalid" + href),
  );
  for (const [href, name] of nav) {
    const metadata = seo(href, name, name);
    assert.equal(metadata.alternates?.canonical, "https://studio.example.invalid" + href);
    assert.equal(metadata.openGraph?.url, metadata.alternates?.canonical);
  }
});
