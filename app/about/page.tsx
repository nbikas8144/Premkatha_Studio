import { Banner, Introduction, WhyUs, BookingCTA } from "@/components/sections";
import { photos } from "@/lib/media";
import { seo } from "@/lib/seo";

export const metadata = seo(
  "/about",
  "About Us",
  "Meet the approach behind Premkatha Studio, a wedding photography and filmmaking team serving Odisha and all of India.",
);
export default function About() {
  return (
    <>
      <Banner title="About Us" label="Premkatha Studio" photo={photos.engagement} />
      <Introduction full />
      <WhyUs />
      <BookingCTA />
    </>
  );
}
