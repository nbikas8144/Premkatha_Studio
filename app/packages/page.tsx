import { Banner, Pricing, BookingCTA } from "@/components/sections";
import { photos } from "@/lib/media";
import { seo } from "@/lib/seo";

export const metadata = seo(
  "/packages",
  "Wedding Photography Packages in Odisha",
  "Compare Silver, Gold and Platinum packages for affordable wedding photography in Odisha. One to three days of photography and films, from ₹15,000.",
);
export default function PackagesPage() {
  return (
    <>
      <Banner title="Wedding Packages" label="Photography & films" photo={photos.courtyard} />
      <Pricing full />
      <BookingCTA />
    </>
  );
}
