import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Banner, PhotoFrame } from "@/components/sections";
import { ContactLinks } from "@/components/footer";
import { photos } from "@/lib/media";
import { seo } from "@/lib/seo";

export const metadata = seo(
  "/contact",
  "Contact Us",
  "Looking for a wedding photographer in Odisha? Get in touch with Premkatha Studio about your date, location, photography and film requirements.",
);
export default function ContactPage() {
  return (
    <>
      <Banner title="Contact Us" label="Premkatha Studio" photo={photos.rings} />
      <section className="wrap section contact">
        <div>
          <p className="eyebrow">Enquiries</p>
          <h2>Let’s get in touch</h2>
          <p>
            Planning a wedding in Odisha or elsewhere in India? Share your dates, venues and the events
            you’d like us to cover.
          </p>
          <ContactLinks />
          <Link href="/book" className="btn">
            Booking Enquiry <ArrowRight />
          </Link>
        </div>
        <div className="crop">
          <PhotoFrame photo={photos.mehendi} />
        </div>
      </section>
    </>
  );
}
