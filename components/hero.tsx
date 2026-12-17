"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, CalendarDays, ChevronDown, Pause, Play } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import type { Swiper as Slider } from "swiper";
import { slides } from "@/lib/media";
import { studio } from "@/lib/studio";
import { Parallax } from "./motion";
import "swiper/css";
import "swiper/css/effect-fade";

export function Hero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(true);
  const [reduced, setReduced] = useState(true);
  const slider = useRef<Slider | null>(null);
  const hero = useRef<HTMLElement>(null);
  const [onScreen, setOnScreen] = useState(true);

  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => {
      setReduced(query.matches);
      setPaused(query.matches);
    };
    change();
    query.addEventListener("change", change);
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    if (hero.current) observer.observe(hero.current);
    return () => {
      observer.disconnect();
      query.removeEventListener("change", change);
    };
  }, []);

  useEffect(() => {
    const auto = slider.current?.autoplay;
    if (paused || !onScreen) auto?.stop();
    else auto?.start();
  }, [paused, onScreen]);

  const [first, second] = studio.headline.split(", ");
  return (
    <section
      className={"hero" + (paused ? " paused" : "")}
      ref={hero}
      aria-label="Wedding photography slideshow"
      aria-roledescription="carousel"
    >
      <Parallax>
        <Swiper
          modules={[Autoplay, EffectFade]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={reduced ? 0 : 1150}
          rewind
          allowTouchMove
          autoplay={{ delay: 6800, disableOnInteraction: false }}
          onSwiper={(instance) => {
            slider.current = instance;
          }}
          onSlideChange={(instance) => setActive(instance.realIndex)}
        >
          {slides.map((slide, i) => (
            <SwiperSlide key={slide.src}>
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                sizes="(max-width: 740px) 135svh, 100vw"
                quality={86}
                preload={i === 0}
                style={{ objectPosition: slide.focus }}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </Parallax>
      <div className="hero-copy">
        <p className="eyebrow">{studio.tagline}</p>
        <h1>
          {first},<br />
          <em>{second}</em>
        </h1>
        <p className="hero-description">{studio.specialty} across Odisha and all of India</p>
        <div className="actions">
          <Link className="btn" href="/book">
            <CalendarDays />
            Book Your Date Now
          </Link>
          <Link className="btn outline" href="/portfolio">
            Explore Portfolio
            <ArrowRight />
          </Link>
        </div>
      </div>
      <div className="hero-controls">
        <div className="pagination">
          <span aria-live={paused ? "polite" : "off"}>0{active + 1}</span>
          <div className="slide-track">
            {slides.map((slide, i) => (
              <button
                type="button"
                key={slide.src}
                aria-label={"Show slide " + (i + 1)}
                aria-pressed={active === i}
                onClick={() => slider.current?.slideTo(i)}
              />
            ))}
          </div>
          <span>0{slides.length}</span>
          <button
            type="button"
            className="pause"
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play /> : <Pause />}
          </button>
        </div>
        <a href="#studio" className="discover">
          Scroll
          <ChevronDown size={18} />
        </a>
        <div className="arrows">
          {slides[active]?.preview && <small>AI preview</small>}
          <button
            type="button"
            className="circle"
            aria-label="Previous slide"
            onClick={() => slider.current?.slidePrev()}
          >
            <ArrowLeft />
          </button>
          <button
            type="button"
            className="circle"
            aria-label="Next slide"
            onClick={() => slider.current?.slideNext()}
          >
            <ArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}
