// @vitest-environment jsdom
import { renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { trackProgress, useScrollMotion } from "./useScrollMotion";

// jsdom nepočítá rozvržení – výšku stránky, scroll a pozici silnice řídí test
let frames: FrameRequestCallback[] = [];
let trackTop = 750;

function addTrack(): HTMLElement {
  const track = document.createElement("div");
  track.setAttribute("data-scroll-track", "");
  track.getBoundingClientRect = () => ({ top: trackTop }) as DOMRect;
  document.body.append(track);
  return track;
}

function scrollTo(y: number) {
  vi.stubGlobal("scrollY", y);
  window.dispatchEvent(new Event("scroll"));
}

const runFrames = () => {
  const pending = frames;
  frames = [];
  for (const frame of pending) frame(0);
};

beforeEach(() => {
  frames = [];
  trackTop = 750;
  vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => frames.push(callback));
  vi.stubGlobal("cancelAnimationFrame", vi.fn());
  vi.stubGlobal("innerHeight", 1000);
  vi.stubGlobal("scrollY", 0);
  Object.defineProperty(document.documentElement, "scrollHeight", { value: 3000, configurable: true });
  document.documentElement.classList.add("reveal-ready");
});

afterEach(() => {
  document.body.innerHTML = "";
  document.documentElement.className = "";
  document.documentElement.removeAttribute("style");
  Reflect.deleteProperty(document.documentElement, "scrollHeight");
});

describe("trackProgress", () => {
  it.each([
    [1200, 0], // ještě pod oknem
    [850, 0], // silnice je celá vidět, auto se rozjíždí
    [550, 0.5],
    [250, 1], // ve čtvrtině výšky okna
    [-300, 1], // už nad oknem
  ])("horní hrana %ipx v okně 1000px → %f", (top, progress) => {
    expect(trackProgress(top, 1000)).toBeCloseTo(progress);
  });
});

describe("useScrollMotion", () => {
  it("bez třídy reveal-ready („omezit pohyb“, bez JS) nic nenastaví ani nesleduje", () => {
    document.documentElement.classList.remove("reveal-ready");
    const track = addTrack();

    renderHook(() => useScrollMotion());
    scrollTo(500);
    runFrames();

    expect(document.documentElement.style.getPropertyValue("--page-progress")).toBe("");
    expect(track.style.getPropertyValue("--track-progress")).toBe("");
  });

  it("hned po připojení nastaví polohu stránky i silnice a při scrollu je přepočítá jednou za snímek", () => {
    const track = addTrack();
    renderHook(() => useScrollMotion());

    expect(document.documentElement.style.getPropertyValue("--page-progress")).toBe("0");
    expect(Number(track.style.getPropertyValue("--track-progress"))).toBeCloseTo(1 / 6);

    trackTop = 550;
    scrollTo(1000);
    scrollTo(1000);
    expect(frames).toHaveLength(1);
    runFrames();

    expect(document.documentElement.style.getPropertyValue("--page-progress")).toBe("0.5");
    expect(track.style.getPropertyValue("--track-progress")).toBe("0.5");
  });

  it("stránka kratší než okno má polohu 0", () => {
    Object.defineProperty(document.documentElement, "scrollHeight", { value: 800, configurable: true });

    renderHook(() => useScrollMotion());

    expect(document.documentElement.style.getPropertyValue("--page-progress")).toBe("0");
  });

  it("po odpojení přestane sledovat scroll a zruší čekající přepočet", () => {
    const { unmount } = renderHook(() => useScrollMotion());
    scrollTo(300);

    unmount();
    scrollTo(600);

    expect(frames).toHaveLength(1);
    expect(cancelAnimationFrame).toHaveBeenCalledOnce();
  });
});
