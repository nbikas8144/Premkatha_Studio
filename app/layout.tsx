import type { Metadata, Viewport } from "next";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import "@fontsource/dynalight/latin.css";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { business } from "@/lib/seo";
import { origin, canIndex } from "@/lib/config";
import { studio } from "@/lib/studio";
import { BackgroundMusic } from "@/components/background-music";

export const metadata: Metadata = {
  metadataBase: origin ? new URL(origin) : undefined,
  title: { default: studio.name, template: "%s | " + studio.name },
  robots: { index: canIndex, follow: canIndex },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined },
};
export const viewport: Viewport = { themeColor: "#080808" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#content">
          Skip to content
        </a>
        <Header />
        <main id="content">
          {children}
          <BackgroundMusic />
        </main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(business).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
