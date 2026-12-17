import { Banner, BookingCTA } from "@/components/sections";
import { FilmLibrary } from "@/components/films";
import { photos } from "@/lib/media";
import { seo } from "@/lib/seo";

export const metadata = seo(
  "/films",
  "Cinematic Wedding Films",
  "Explore wedding films, highlight edits, trailers and social media reels for celebrations in Odisha and across India.",
);
export default function Films() {
  return (
    <>
      <Banner title="Wedding Films" label="Premkatha in motion" photo={photos.vows} />
      <section className="section wrap collection">
        <FilmLibrary />
      </section>
      <BookingCTA />
    </>
  );
}
