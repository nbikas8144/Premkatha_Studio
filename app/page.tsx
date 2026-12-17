import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/hero";
import {
  Introduction,
  Services,
  Pricing,
  WhyUs,
  BookingCTA,
  Heading,
  PhotoFrame,
} from "@/components/sections";
import { Gallery } from "@/components/gallery";
import { Reveal } from "@/components/motion";
import { featured, photos } from "@/lib/media";
import { seo } from "@/lib/seo";

export const metadata = seo(
  "/",
  "Premkatha Studio | Wedding Photography & Films in Odisha",
  "Plan your wedding photography in Odisha and across India with Premkatha Studio. Explore candid photography, cinematic wedding films and one to three day packages.",
);

export default function Home() {
  return (
    <>
      <Hero />
      <Introduction />
      <Services />
      <section className="section wrap">
        <Heading label="Featured portfolio" title="Wedding Moments" />
        <Gallery items={featured} filterable={false} />
        <div className="center">
          <Link className="btn outline" href="/gallery">
            View Full Gallery <ArrowRight />
          </Link>
        </div>
      </section>
      <Pricing />
      <section className="section wrap">
        <Reveal className="film-feature">
          <div className="crop">
            <PhotoFrame photo={photos.vows} sizes="(max-width: 800px) 100vw, 56vw" />
          </div>
          <div>
            <p className="eyebrow">In motion</p>
            <h2>
              Cinematic
              <br />
              <em>Wedding Films</em>
            </h2>
            <p>
              Hear the music as you walk in, the laughter during the speeches and the voices of the
              people who were there.
            </p>
            <Link className="text-link" href="/films">
              Explore wedding films <ArrowRight />
            </Link>
          </div>
        </Reveal>
      </section>
      <WhyUs />
      <BookingCTA />
    </>
  );
}
