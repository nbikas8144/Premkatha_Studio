import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Banner, BookingCTA } from "@/components/sections";
import { Gallery } from "@/components/gallery";
import { photos, portfolio } from "@/lib/media";
import { seo } from "@/lib/seo";

export const metadata = seo(
  "/portfolio",
  "Wedding Photography Portfolio",
  "Explore candid wedding photography, portraits, mehendi details and engagement inspiration by occasion. Plan your coverage with Premkatha Studio.",
);

export default function Portfolio() {
  return (
    <>
      <Banner title="Portfolio" label="Selected celebrations" photo={photos.portrait} />
      <section className="wrap section collection">
        <Gallery items={portfolio} />
        <div className="center">
          <Link href="/gallery" className="btn outline">
            All Celebrations <ArrowRight />
          </Link>
        </div>
      </section>
      <BookingCTA />
    </>
  );
}
