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
        className={`absolute inset-0 -z-20 size-full object-cover transition-opacity duration-1000 ${started ? "opacity-100" : "opacity-0"}`}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={paused ? "Přehrát video na pozadí" : "Pozastavit video na pozadí"}
        className="absolute right-5 bottom-5 z-10 inline-flex size-11 items-center justify-center border-2 border-white/50 text-white transition-colors hover:border-white hover:bg-white hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 md:right-8 md:bottom-8"
      >
        {paused ? <Play aria-hidden="true" className="size-4" /> : <Pause aria-hidden="true" className="size-4" />}
      </button>
    </>
  );
}
