"use client";

import { useEffect, useRef, useState } from "react";
import { Music2, Pause } from "lucide-react";

export function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.volume = 0.35;

    const startMusic = async () => {
      try {
        await audio.play();
        removeListeners();
      } catch {
        // Wait for visitor interaction.
      }
    };

    const removeListeners = () => {
      document.removeEventListener("click", startMusic);
      document.removeEventListener("keydown", startMusic);
    };

    document.addEventListener("click", startMusic);
    document.addEventListener("keydown", startMusic);

    startMusic();

    return removeListeners;
  }, []);

  const toggleMusic = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
      } catch {
        // Audio may be unavailable.
      }
    } else {
      audio.pause();
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/wedding.mp3"
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
      />

      <button
        type="button"
        className={`background-music ${
          isPlaying ? "music-playing" : ""
        }`}
        onClick={toggleMusic}
        aria-label={
          isPlaying ? "Pause music" : "Play music"
        }
        title={isPlaying ? "Pause music" : "Play music"}
      >
        {isPlaying ? <Pause /> : <Music2 />}

        <span className="music-wave" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </span>
      </button>
    </>
  );
}