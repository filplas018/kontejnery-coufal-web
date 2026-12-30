"use client";

import { useEffect } from "react";

/** Prvek, jehož pozici v okně čte CSS (auto v Postupu jede podle `--track-progress`). */
export const TRACK_SELECTOR = "[data-scroll-track]";

/**
 * Pozice prvku v okně 0–1: 0 = horní hrana prvku je v 85 % výšky okna (auto se rozjede, až je silnice celá
 * vidět), 1 = horní hrana je ve 25 % (auto dojede, zatímco jsou kroky pod silnicí na očích).
 */
export function trackProgress(top: number, viewportHeight: number): number {
  return Math.min(1, Math.max(0, (viewportHeight * 0.85 - top) / (viewportHeight * 0.6)));
}

// Pohyb podle scrollu ve všech prohlížečích (CSS scroll-driven animations Firefox neumí): při scrollu
// nastaví `--page-progress` na <html> (otáčení kol) a `--track-progress` na prvcích `data-scroll-track`.
// Jako animace při scrollu běží jen s třídou `reveal-ready` – s JavaScriptem a bez „omezit pohyb“;
// jinak proměnné nevzniknou a kola i auto stojí ve výchozí poloze.
export function useScrollMotion(): void {
  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("reveal-ready")) {
      return;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const scrollable = html.scrollHeight - window.innerHeight;
      html.style.setProperty("--page-progress", String(scrollable > 0 ? window.scrollY / scrollable : 0));
      for (const track of document.querySelectorAll<HTMLElement>(TRACK_SELECTOR)) {
        track.style.setProperty("--track-progress", String(trackProgress(track.getBoundingClientRect().top, window.innerHeight)));
      }
    };
    // Nejvýš jeden přepočet za snímek
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);
}
