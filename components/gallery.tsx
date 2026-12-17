"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Maximize2 } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import type { Photo } from "@/lib/media";
import { Modal } from "./modal";

export function Gallery({ items, filterable = true }: { items: Photo[]; filterable?: boolean }) {
  const [category, setCategory] = useState("All");
  const [index, setIndex] = useState<number | null>(null);
  const reduced = useReducedMotion();
  const filtered = items.filter((photo) => category === "All" || category === photo.category);
  const current = index === null ? null : filtered[index];
  const step = (direction: number) =>
    setIndex((i) => ((i || 0) + direction + filtered.length) % filtered.length);

  return (
    <>
      {items.some((p) => p.preview) && (
        <p className="preview-note">
          AI-generated examples for inspiration. These images are not Premkatha Studio client work.
        </p>
      )}
      {filterable && (
        <div className="filters" role="group" aria-label="Photo category">
          {["All", ...new Set(items.map((item) => item.category))].map((name) => (
            <button key={name} aria-pressed={name === category} onClick={() => setCategory(name)}>
              {name}
            </button>
          ))}
        </div>
      )}
      <div className={"masonry" + (filtered.length < 3 ? " few" : "")} key={category}>
        {filtered.map((photo, i) => (
          <motion.button
            type="button"
            key={photo.src}
            initial={reduced ? false : { opacity: 0.6, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42 }}
            onClick={() => setIndex(i)}
            aria-label={"View " + photo.alt}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              style={{ objectPosition: photo.focus }}
              sizes="(max-width: 540px) 95vw, (max-width: 900px) 50vw, 33vw"
            />
            <span>
              <Maximize2 />
              {photo.category}
            </span>
          </motion.button>
        ))}
      </div>
      {current && index !== null && (
        <Modal close={() => setIndex(null)} label="Image viewer" step={step}>
          <figure className="full-photo">
            <div>
              <Image
                key={current.src}
                src={current.src}
                fill
                alt={current.alt}
                sizes="100vw"
                quality={86}
                loading="eager"
              />
            </div>
            <figcaption aria-live="polite">
              {index + 1} / {filtered.length} &nbsp;·&nbsp; {current.category}
              {current.preview && " · AI preview"}
            </figcaption>
          </figure>
          {filtered.length > 1 && (
            <>
              <button className="circle previous" aria-label="Previous photo" onClick={() => step(-1)}>
                <ArrowLeft />
              </button>
              <button className="circle next" aria-label="Next photo" onClick={() => step(1)}>
                <ArrowRight />
              </button>
            </>
          )}
        </Modal>
      )}
    </>
  );
}
