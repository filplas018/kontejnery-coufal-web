"use client";

import { useCallback, useRef, useState, useSyncExternalStore } from "react";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

type NetworkInformation = { saveData?: boolean };

function subscribe(onChange: () => void): () => void {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

// Video jen bez „omezit pohyb“ a bez úspory dat (Data Saver) – jinak zůstane fotka
function canPlay(): boolean {
  const connection = (navigator as Navigator & { connection?: NetworkInformation }).connection;
  return !window.matchMedia(REDUCED_MOTION).matches && connection?.saveData !== true;
}

// Na serveru a při hydrataci je vidět jen fotka; video se připojí až v prohlížeči
const serverSnapshot = () => false;

// Video na pozadí úvodní fotky: připojí se jen tam, kde smí hrát, zviditelní se až s prvním snímkem
// (do té doby je vidět fotka) a jde pozastavit – pohyb delší než 5 s musí jít zastavit (WCAG 2.2.2).
export function useBackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const enabled = useSyncExternalStore(subscribe, canPlay, serverSnapshot);
  const [started, setStarted] = useState(false);
  // Dokud prohlížeč autoplay nespustí (nebo ho zablokuje), video stojí
  const [paused, setPaused] = useState(true);

  const toggle = useCallback(() => {
    const video = videoRef.current;
    if (!video) {
      return;
    }
    if (video.paused) {
      // Přehrání může prohlížeč odmítnout – stav pak zůstane „pozastaveno“
      video.play().catch(() => undefined);
    } else {
      video.pause();
    }
  }, []);

  return {
    videoRef,
    enabled,
    started,
    paused,
    toggle,
    onPlaying: () => setStarted(true),
    onPlay: () => setPaused(false),
    onPause: () => setPaused(true),
  };
}
