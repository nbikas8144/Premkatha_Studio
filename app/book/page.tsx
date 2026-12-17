import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Booking } from "@/components/booking";
import { Banner } from "@/components/sections";
import { photos } from "@/lib/media";
import { contacts } from "@/lib/config";
import { seo } from "@/lib/seo";

export const metadata = seo(
  "/book",
  "Book Your Date",
  "Enquire about your event date and select a Premkatha Studio wedding photography package. Share your venue and requirements with the studio.",
);

export default function Book() {
  return (
    <>
      <Banner title="Book Your Date" label="Booking enquiry" photo={photos.reception} />
      <section className="section wrap booking">
        <div>
          <p className="eyebrow">Your celebration</p>
          <h2>
            Tell us about <em>your day</em>
          </h2>
          <p>
            Share your plans, even if you’re still deciding on a package. For a multi-day wedding, enter
            the first date and list the other ceremonies below.
          </p>
          <Link href="/packages" className="text-link">
            Compare packages <ArrowRight />
          </Link>
          {contacts.phone && (
            <a className="text-link" href={"tel:+" + contacts.phone}>
              <Phone />
              Call the studio
            </a>
          )}
        </div>
        <Suspense fallback={<p>Loading enquiry form…</p>}>
          <Booking number={contacts.whatsapp} />
        </Suspense>
      </section>
    </>
  );
}
