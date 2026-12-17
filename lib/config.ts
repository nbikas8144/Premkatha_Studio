import type { events } from "./studio";

// Read on the server. Pass only published fields to interactive components.
function website(input?: string) {
  if (!input) return "";
  const url = new URL(input);
  if (url.protocol !== "https:") throw new Error("Use HTTPS for public URLs");
  return url.href;
}

function phone(input?: string) {
  const digits = (input || "").replace(/[ ()+.-]/g, "");
  if (!digits) return "";
  if (!/^[1-9]\d{7,14}$/.test(digits)) throw new Error("Use an international number with country code");
  return digits;
}

export const contacts = {
  phone: phone(process.env.STUDIO_PHONE),
  whatsapp: phone(process.env.STUDIO_WHATSAPP),
  email: process.env.STUDIO_EMAIL?.trim(),
  address: process.env.STUDIO_ADDRESS?.trim(),
  socials: [
    ["Instagram", website(process.env.STUDIO_INSTAGRAM)],
    ["Facebook", website(process.env.STUDIO_FACEBOOK)],
    ["YouTube", website(process.env.STUDIO_YOUTUBE)],
  ].filter(([, url]) => url),
};
export const origin = website(process.env.STUDIO_URL).replace(/\/$/, "");
export const canIndex =
  !!origin &&
  process.env.ALLOW_INDEXING === "true" &&
  (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production");

const eventPrices: Record<(typeof events)[number]["id"], number> = {
  mehendi: 2599,
  marriage: 3000,
  reception: 3000,
  "ring-ceremony": 3000,
  birthday: 3000,
};

const scope = process.env.SERVICE_COVERAGE;
export const inclusion =
  scope === "both"
    ? "Photography & videography"
    : scope === "photography"
      ? "Photography only"
      : scope === "videography"
        ? "Videography only"
        : "";

export function priceFor(event: keyof typeof eventPrices) {
  return inclusion || process.env.NODE_ENV === "development" ? eventPrices[event] : null;
}
