import { test } from "node:test";
import assert from "node:assert/strict";
import { events } from "../lib/studio";

test("an unconfigured production build withholds event pricing, contact links and indexing", async () => {
  Object.assign(process.env, {
    NODE_ENV: "production",
    STUDIO_URL: "",
    SERVICE_COVERAGE: "",
    STUDIO_PHONE: "",
    STUDIO_WHATSAPP: "",
  });
  const { contacts, priceFor, canIndex } = await import("../lib/config");
  const { default: sitemap } = await import("../app/sitemap");
  assert.equal(canIndex, false);
  assert.deepEqual(sitemap(), []);
  assert.equal(contacts.whatsapp, "");
  assert.equal(contacts.phone, "");
  for (const event of events) assert.equal(priceFor(event.id), null);
});
