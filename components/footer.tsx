import Link from "next/link";
import { Mail, MapPin, Phone, MessageCircle, ArrowUpRight } from "lucide-react";
import { studio, events, packages, nav } from "@/lib/studio";
import { contacts } from "@/lib/config";
import { whatsappLink } from "@/lib/enquiry";
import { gallery } from "@/lib/media";
import { Brand } from "./brand";

export function ContactLinks() {
  return (
    <div className="contact-links">
      {contacts.phone && (
        <a href={"tel:+" + contacts.phone}>
          <Phone />+{contacts.phone}
        </a>
      )}

      {contacts.whatsapp && (
        <a href={`${whatsappLink(contacts.whatsapp)}?text=${encodeURIComponent(
            "Hello Premkatha Studio! 👋\n\nI am interested in your photography and videography services.\n\nCould you please share your available event packages, pricing and booking details?\n\nThank you!"
          )}`} >
          <MessageCircle /> +{contacts.whatsapp}
        </a>
      )}

      {contacts.email && (
        <a href={"mailto:" + contacts.email}>
          <Mail />+{contacts.email}
        </a>
      )}

      <p>
        <MapPin />
        {contacts.address || studio.areas.join(" · ")}
      </p>

      <div className="socials">
        {contacts.socials.map(([name, href]) => (
          <a
            key={name}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {name}
            <ArrowUpRight />
          </a>
        ))}
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-main">
          <div>
            <Brand />
            <p>
              Wedding photography and cinematic films across Odisha and India.
            </p>
          </div>

          <div>
            <h2>Quick links</h2>
            {nav
              .filter(([path]) =>
                !["/services", "/packages", "/contact"].includes(path)
              )
              .map(([href, name]) => (
                <Link key={href} href={href}>
                  {name}
                </Link>
              ))}
          </div>

          <div>
            <h2>
              <Link href="/services">Services</Link>
            </h2>

            {events.map((e) => (
              <Link key={e.id} href={"/book?event=" + e.id}>
                {e.name}
              </Link>
            ))}
          </div>

          <div>
            <h2>
              <Link href="/packages">Wedding packages</Link>
            </h2>

            {packages.map((p) => (
              <Link key={p.id} href={"/packages#" + p.id}>
                {p.name}
              </Link>
            ))}
          </div>

          <div>
            <h2>
              <Link href="/contact">Contact us</Link>
            </h2>

            <ContactLinks />

            <Link href="/book">Booking enquiry →</Link>
          </div>
        </div>

        <div className="legal">
          <p>
            © {new Date().getFullYear()} {studio.name}. All rights reserved.
          </p>

          {gallery.some((photo) => photo.preview) && (
            <p>
              AI-generated previews are illustrative and do not show studio work.
            </p>
          )}

          {process.env.SHOW_DEVELOPER_CREDIT === "true" && (
            <p>Designed &amp; Developed by Vardhan Media Network</p>
          )}
        </div>
      </div>

      {contacts.whatsapp && (
        <a
          className="whatsapp"
          href={`${whatsappLink(contacts.whatsapp)}?text=${encodeURIComponent(
            "Hello Premkatha Studio! 👋\n\nI am interested in your photography and videography services.\n\nCould you please share your available event packages, pricing and booking details?\n\nThank you!"
          )}`}
          aria-label="Enquire on WhatsApp"
        >
          <MessageCircle />
        </a>
      )}
    </footer>
  );
}