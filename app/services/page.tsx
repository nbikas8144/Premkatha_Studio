import { Banner, Services, BookingCTA } from "@/components/sections";
import { photos } from "@/lib/media";
import { seo } from "@/lib/seo";

export const metadata = seo(
  "/services",
  "Wedding & Event Photography Services",
  "Explore marriage, reception, birthday, ring ceremony and mehendi photography and videography services across Odisha and India.",
);
export default function ServicesPage() {
  return (
    <>
      <Banner title="Our Services" label="Celebrations across India" photo={photos.henna} />
      <Services full />
      <BookingCTA />
    </>
  );
}
