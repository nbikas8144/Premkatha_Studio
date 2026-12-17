"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import { films, filmFormats, type Film } from "@/lib/media";
import { Modal } from "./modal";

export function FilmLibrary() {
  const [selected, setSelected] = useState<Film | null>(null);
  if (!films.length)
    return (
      <>
        <p className="preview-note">Film samples are coming soon. Explore the four formats below.</p>
        <div className="film-grid">
          {filmFormats.map((item) => (
            <article key={item.name}>
              <div className="crop">
                <Image
                  src={item.photo.src}
                  alt={item.photo.alt}
                  fill
                  style={{ objectPosition: item.photo.focus }}
                  sizes="(max-width:680px) 100vw, 48vw"
                />
              </div>
              <h3>{item.name}</h3>
              <p>{item.summary}</p>
            </article>
          ))}
        </div>
      </>
    );

  return (
    <>
      <div className="film-grid">
        {films.map((film) => (
          <button className="film" type="button" onClick={() => setSelected(film)} key={film.title}>
            <span className="crop">
              <Image
                src={film.poster.src}
                alt={film.poster.alt}
                fill
                sizes="(max-width:680px) 100vw, 48vw"
              />
              <span className="circle">
                <Play />
              </span>
            </span>
            <strong>{film.title}</strong>
            <span>{film.format}</span>
          </button>
        ))}
      </div>
      {selected && (
        <Modal close={() => setSelected(null)} label={selected.title}>
          <div className={"player" + (selected.format === "Social Media Reels" ? " reel" : "")}>
            {selected.youtubeId ? (
              <iframe
                title={selected.title}
                src={
                  "https://www.youtube-nocookie.com/embed/" +
                  encodeURIComponent(selected.youtubeId) +
                  "?autoplay=1"
                }
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />
            ) : (
              <video
                controls
                autoPlay
                playsInline
                aria-label={selected.title}
                poster={selected.poster.src}
                src={selected.file}
              />
            )}
          </div>
        </Modal>
      )}
    </>
  );
}
