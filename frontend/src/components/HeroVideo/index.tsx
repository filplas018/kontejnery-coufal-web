"use client";

import { Pause, Play } from "lucide-react";

import { useBackgroundVideo } from "./useBackgroundVideo";

// Dekorativní video bez zvuku ve smyčce přes úvodní fotku (pole Video na pozadí v bloku Úvodní fotka).
// Fotka pod ním slouží jako náhled, než se video rozjede, a jako náhrada při „omezit pohyb“ nebo úspoře dat.
export function HeroVideo({ src }: { src: string }) {
  const { videoRef, enabled, started, paused, toggle, onPlaying, onPlay, onPause } = useBackgroundVideo();
  if (!enabled) {
    return null;
  }

  return (
    <>
      <video
        ref={videoRef}
        src={src}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
        onPlaying={onPlaying}
        onPlay={onPlay}
        onPause={onPause}
        className={`absolute inset-0 size-full object-cover transition-opacity duration-1000 ${started ? "opacity-100" : "opacity-0"}`}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={paused ? "Přehrát video na pozadí" : "Pozastavit video na pozadí"}
        // Na mobilu nahoře – dole přes video zasahuje text
        className="absolute top-0 right-0 inline-flex size-12 items-center justify-center bg-ink/60 text-white transition-colors hover:bg-brand lg:top-auto lg:bottom-0 hover:text-on-brand focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-brand"
      >
        {paused ? <Play aria-hidden="true" className="size-5" /> : <Pause aria-hidden="true" className="size-5" />}
      </button>
    </>
  );
}
