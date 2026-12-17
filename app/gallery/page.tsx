import { Banner, BookingCTA } from "@/components/sections";
import { Gallery } from "@/components/gallery";
import { photos, gallery } from "@/lib/media";
import { seo } from "@/lib/seo";

export const metadata = seo(
  "/gallery",
  "Photography Gallery",
  "Browse wedding, mehendi, reception, engagement and birthday photography by category. View full-screen photos and plan your celebration.",
);

export default function GalleryPage() {
  return (
    <>
      <Banner title="Gallery" label="All celebrations" photo={photos.petals} />
      <section className="wrap section collection">
        <Gallery items={gallery} />
      </section>
      <BookingCTA />
    </>
  );
}
