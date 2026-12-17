import assert from "node:assert/strict";
import { test } from "node:test";
import { enquiry, selection, whatsappLink } from "../lib/enquiry";
import { packages, events, rupees } from "../lib/studio";

const values = {
  name: "Preview Tester",
  phone: "+91 00000 00000",
  email: "form@example.invalid",
  event: "marriage",
  package: "gold",
  date: "2030-03-08",
  location: "Test venue #1",
  notes: "Day 1 & 2\nFamily portraits + rings?",
};

function form(changes: Partial<typeof values> = {}) {
  const data = new FormData();
  for (const [key, value] of Object.entries({ ...values, ...changes })) data.set(key, value);
  return data;
}

test("keeps every submitted field intact in an encoded WhatsApp draft", () => {
  const message = enquiry(form(), values.date);
  const link = new URL(whatsappLink("12025550100", message));
  assert.equal(link.origin, "https://wa.me");
  assert.equal(link.pathname, "/12025550100");
  assert.equal(link.searchParams.get("text"), message);
  for (const entry of [
    values.name,
    values.email,
    values.phone,
    "Marriage",
    "Gold (₹30,000)",
    values.date,
    values.location,
    values.notes,
  ])
    assert.ok(message.includes(entry));
  assert.doesNotMatch(message, /confirmed|reserved/i);
  assert.equal(whatsappLink("", message), "");
  assert.equal(whatsappLink("invalid", message), "");
});

test("all service and package links make valid selections", () => {
  for (const plan of packages) {
    assert.deepEqual(selection(null, plan.id), { eventId: "marriage", packageId: plan.id });
    assert.ok(enquiry(form({ package: plan.id }), values.date).includes(rupees(plan.price)));
  }
  for (const event of events) {
    assert.deepEqual(selection(event.id, null), { eventId: event.id, packageId: "" });
    assert.ok(enquiry(form({ event: event.id, package: "" }), values.date).includes(event.name));
  }
  assert.deepEqual(selection("invalid", "invalid"), { eventId: "", packageId: "" });
});

test("rejects past and invalid dates, bad contact information and unknown options", () => {
  for (const changes of [
    { name: " " },
    { phone: "0000000000" },
    { phone: "123" },
    { phone: "12345abcd67890" },
    { email: "no-address" },
    { location: " " },
    { package: "bronze" },
    { event: "" },
    { date: "2029-12-31" },
    { date: "2030-02-30" },
    { date: "" },
  ])
    assert.throws(() => enquiry(form(changes), values.date));
});
