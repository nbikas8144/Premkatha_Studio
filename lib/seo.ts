import type { Metadata } from "next";
import { origin, contacts } from "./config";
import { studio, packages, type nav } from "./studio";
import { logo, slides } from "./media";

export function seo(path: (typeof nav)[number][0], title: string, description: string): Metadata {
  const url = origin ? origin + path : undefined;
  const image = !slides[0].preview ? slides[0].src : logo;
  const images = origin && image ? [{ url: origin + image, alt: studio.name }] : [];
  return {
    title,
    description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: {
      type: "website",
      siteName: studio.name,
      locale: "en_IN",
      url,
      title,
      description,
      images,
    },
    twitter: { card: images.length ? "summary_large_image" : "summary", title, description, images },
  };
}

export const business = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: studio.name,
  description: "Wedding photography and cinematic films across Odisha and India.",
  areaServed: [
    { "@type": "State", name: "Odisha" },
    { "@type": "Country", name: "India" },
  ],
  url: origin || undefined,
  logo: origin && logo ? origin + logo : undefined,
  image: origin && !slides[0].preview ? origin + slides[0].src : undefined,
  address: contacts.address || undefined,
  email: contacts.email || undefined,
  telephone: contacts.phone ? "+" + contacts.phone : undefined,
  sameAs: contacts.socials.map(([, url]) => url),
  makesOffer: packages.map((p) => ({
    "@type": "Offer",
    price: p.price,
    priceCurrency: "INR",
    itemOffered: { "@type": "Service", name: p.name + " Wedding Package", description: p.occasions },
  })),
};
