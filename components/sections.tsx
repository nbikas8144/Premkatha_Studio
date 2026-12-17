import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CalendarDays, Camera, Check, Clapperboard, MapPin, Video } from "lucide-react";
import { events, coverage, packages, reasons, studio, rupees } from "@/lib/studio";
import { priceFor, inclusion } from "@/lib/config";
import { photos, type Photo } from "@/lib/media";
import { Reveal } from "./motion";

export function PhotoFrame({
  photo,
  sizes = "(max-width: 680px) 100vw, 36vw",
  priority = false,
}: {
  photo: Photo;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <Image
      alt={photo.alt}
      src={photo.src}
      fill
      style={{ objectPosition: photo.focus }}
      sizes={sizes}
      preload={priority}
    />
  );
}

export function Banner({ title, label, photo }: { title: string; label: string; photo: Photo }) {
  return (
    <section className="banner">
      <PhotoFrame photo={photo} sizes="100vw" priority />
      <div>
        <p className="eyebrow">{label}</p>
        <h1>{title}</h1>
      </div>
      {photo.preview && <small>AI preview</small>}
    </section>
  );
}

export function Heading({ label, title }: { label: string; title: string }) {
  return (
    <Reveal className="heading">
      <p className="eyebrow">{label}</p>
      <h2>{title}</h2>
    </Reveal>
  );
}

export function Introduction({ full = false }) {
  return (
    <section className="section wrap" id="studio">
      <Reveal className="intro">
        <div className="image-pair">
          <div>
            <PhotoFrame photo={photos.bride} />
          </div>
          <div>
            <PhotoFrame photo={photos.henna} sizes="(max-width: 680px) 40vw, 20vw" />
          </div>
        </div>
        <div>
          <p className="eyebrow">Premkatha Studio</p>
          <h2>
            Turning Moments Into <em>Timeless Memories</em>
          </h2>
          <p>
            A glance across the mandap. Your mother fastening the last bangle. The friends who keep you
            on the dance floor.
          </p>
          <p>
            We’re wedding photographers and filmmakers working across Odisha and India. We pair candid
            wedding photography with traditional portraits and cinematic films, so you can revisit the
            whole day, including the parts you missed.
          </p>
          {full ? (
            <Link className="text-link" href="/services">
              Explore our services <ArrowRight />
            </Link>
          ) : (
            <Link className="text-link" href="/about">
              About the studio <ArrowRight />
            </Link>
          )}
        </div>
      </Reveal>
      {full && (
        <Reveal className="values">
          <div>
            <h3>Our mission</h3>
            <p>
              To tell the story of your wedding through the people, places and little details that make
              it yours.
            </p>
          </div>
          <div>
            <h3>Our values</h3>
            <p>
              Care for your traditions, patience with family portraits and attention to the natural
              moments between ceremonies.
            </p>
          </div>
        </Reveal>
      )}
    </section>
  );
}

export function Services({ full = false }) {
  const list = full ? events : events.slice(0, 3);
  return (
    <section className="section tint">
      <div className="wrap">
        <Heading label="Photography & videography" title={full ? "Event Coverage" : "Our Services"} />
        <div className="service-grid">
          {list.map((event) => {
            const price = priceFor(event.id);
            return (
              <Reveal className="service" key={event.id}>
                <div className="crop">
                  <PhotoFrame photo={photos[event.image]} />
                </div>
                <div>
                  <h3>{event.name}</h3>
                  <p>{event.description}</p>
                  <div className="service-icons" aria-label="Photography and videography options">
                    <Camera aria-label="Photography" />
                    <span />
                    <Video aria-label="Videography" />
                    {price && <strong>{rupees(price)}</strong>}
                  </div>
                  <small>
                    {price ? inclusion || "Coverage to be confirmed" : "Enquire for rates and coverage"}
                  </small>
                  <Link className="text-link" href={"/book?event=" + event.id}>
                    Booking enquiry <ArrowRight />
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>
        {!full && (
          <div className="center">
            <Link href="/services" className="btn outline">
              View All Services <ArrowRight />
            </Link>
          </div>
        )}
        {full && (
          <Reveal className="values coverage">
            {coverage.map((item, i) => (
              <div key={item.name}>
                {i === 0 ? <Camera /> : <Clapperboard />}
                <h3>{item.name}</h3>
                <ul>
                  {item.features.map((feature) => (
                    <li key={feature}>
                      <Check /> {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Reveal>
        )}
      </div>
    </section>
  );
}

export function Pricing({ full = false }) {
  return (
    <section className="section packages">
      <div className="wrap">
        <Heading title={full ? "Choose Your Coverage" : "Wedding Packages"} label="One to three days" />
        <div className="price-grid">
          {packages.map((plan) => (
            <Reveal key={plan.id} className={"price " + plan.id}>
              <article id={plan.id}>
                {plan.id === "gold" && <span className="ribbon">Most Popular · Best Value</span>}
                <h3>{plan.name}</h3>
                <strong>{rupees(plan.price)}</strong>
                <p>
                  {plan.days} · {plan.occasions}
                </p>
                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <Check />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  className={"btn " + (plan.id === "gold" ? "" : "outline")}
                  href={"/book?package=" + plan.id}
                >
                  Book This Package <ArrowRight />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyUs() {
  return (
    <section className="section why">
      <div className="wrap">
        <Heading label="The studio" title="Why Choose Premkatha Studio" />
        <Reveal>
          <ul>
            {reasons.map((item) => (
              <li key={item}>
                <Check />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

export function BookingCTA() {
  return (
    <section className="cta">
      <PhotoFrame photo={photos.courtyard} sizes="100vw" />
      <Reveal>
        <p className="eyebrow">
          <MapPin size={16} />
          {studio.areas.join(" · ")}
        </p>
        <h2>When is your wedding?</h2>
        <Link href="/book" className="btn">
          <CalendarDays /> Book Your Date Now
        </Link>
      </Reveal>
    </section>
  );
}
