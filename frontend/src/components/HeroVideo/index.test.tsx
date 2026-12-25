// @vitest-environment jsdom
import { act, fireEvent, render, renderHook, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { HeroVideo } from "./index";
import { useBackgroundVideo } from "./useBackgroundVideo";

const SRC = "https://cms.example.cz/assets/video-1";

// jsdom neumí matchMedia ani přehrávání – „omezit pohyb“ a stav videa řídí test
let reducedMotion = false;
const motionListeners = new Set<() => void>();
let videoPaused = true;

beforeEach(() => {
  reducedMotion = false;
  videoPaused = true;
  motionListeners.clear();
  vi.stubGlobal("matchMedia", (query: string) => ({
    get matches() {
      return query === "(prefers-reduced-motion: reduce)" && reducedMotion;
    },
    addEventListener: (_type: string, listener: () => void) => motionListeners.add(listener),
    removeEventListener: (_type: string, listener: () => void) => motionListeners.delete(listener),
  }));
  vi.spyOn(HTMLMediaElement.prototype, "paused", "get").mockImplementation(() => videoPaused);
  vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
  vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => undefined);
});

afterEach(() => {
  Reflect.deleteProperty(navigator, "connection");
});

const video = () => document.querySelector("video");
const toggleButton = () => screen.getByRole("button", { name: /video na pozadí/ });

describe("HeroVideo", () => {
  it("na serveru nic nevykreslí – do hydratace je vidět jen fotka", () => {
    expect(renderToString(<HeroVideo src={SRC} />)).toBe("");
  });

  it("přehraje se bez zvuku ve smyčce, skryté čtečkám, a zviditelní se až s prvním snímkem", () => {
    render(<HeroVideo src={SRC} />);

    const element = video();
    expect(element).toHaveAttribute("src", SRC);
    expect(element).toHaveAttribute("autoplay");
    expect(element).toHaveAttribute("loop");
    expect(element).toHaveAttribute("playsinline");
    expect(element?.muted).toBe(true);
    expect(element).toHaveAttribute("aria-hidden", "true");
    expect(element).toHaveClass("opacity-0");

    fireEvent.playing(element!);

    expect(element).toHaveClass("opacity-100");
  });

  it("jde pozastavit a znovu spustit; tlačítko ukazuje skutečný stav videa", async () => {
    render(<HeroVideo src={SRC} />);
    // Autoplay ještě neběží (nebo ho prohlížeč zablokoval)
    expect(toggleButton()).toHaveAccessibleName("Přehrát video na pozadí");

    fireEvent.play(video()!);
    videoPaused = false;
    expect(toggleButton()).toHaveAccessibleName("Pozastavit video na pozadí");

    await userEvent.click(toggleButton());
    expect(HTMLMediaElement.prototype.pause).toHaveBeenCalledOnce();
    fireEvent.pause(video()!);
    videoPaused = true;
    expect(toggleButton()).toHaveAccessibleName("Přehrát video na pozadí");

    await userEvent.click(toggleButton());
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledOnce();
  });

  it("odmítnuté přehrání (blokovaný autoplay) nic nerozbije", async () => {
    vi.mocked(HTMLMediaElement.prototype.play).mockRejectedValue(new DOMException("NotAllowedError"));
    render(<HeroVideo src={SRC} />);

    await userEvent.click(toggleButton());

    expect(toggleButton()).toHaveAccessibleName("Přehrát video na pozadí");
  });

  it("s „omezit pohyb“ se video vůbec nenačte – zůstane fotka", () => {
    reducedMotion = true;

    render(<HeroVideo src={SRC} />);

    expect(video()).toBeNull();
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("zapnutí „omezit pohyb“ za běhu video odebere", () => {
    render(<HeroVideo src={SRC} />);
    expect(video()).not.toBeNull();

    act(() => {
      reducedMotion = true;
      for (const listener of motionListeners) listener();
    });

    expect(video()).toBeNull();
  });

  it("s úsporou dat se video nestahuje", () => {
    Object.defineProperty(navigator, "connection", { value: { saveData: true }, configurable: true });

    render(<HeroVideo src={SRC} />);

    expect(video()).toBeNull();
  });

  it("po odpojení přestane sledovat nastavení pohybu", () => {
    const { unmount } = render(<HeroVideo src={SRC} />);

    unmount();

    expect(motionListeners.size).toBe(0);
  });
});

describe("useBackgroundVideo", () => {
  it("bez připojeného videa přepnutí nic nedělá", () => {
    const { result } = renderHook(() => useBackgroundVideo());

    act(() => result.current.toggle());

    expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled();
    expect(HTMLMediaElement.prototype.pause).not.toHaveBeenCalled();
  });
});
