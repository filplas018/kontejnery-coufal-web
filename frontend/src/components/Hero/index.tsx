import Image from "next/image";
import type { ReactNode } from "react";

import { HeroVideo } from "@/components/HeroVideo";
import { revealDelay } from "@/lib/reveal";
import { tidyText } from "@/lib/typography";

import fallbackPhoto from "./fallback.jpg";

// Výška hero na počítači a výška fotky nad textem na mobilu
const SIZES = {
  // Úvodní stránka – skoro celá obrazovka, zespodu vykukuje další sekce
  full: { grid: "lg:min-h-[min(100svh-8.5rem,54rem)]", media: "h-[52svh] min-h-80 lg:h-auto", title: "text-hero" },
  // Hlavní stránky (Služby, Ceník, Kontakt, detail služby)
  page: { grid: "lg:min-h-[34rem]", media: "h-[42svh] min-h-72 lg:h-auto", title: "text-title" },
  // Nižší (textové stránky, 404)
  compact: { grid: "lg:min-h-[24rem]", media: "h-[30svh] min-h-56 lg:h-auto", title: "text-title" },
} as const;

type Props = {
  title: string;
  text?: string | null;
  imageUrl?: string | null;
  /** Video přes fotku (bez zvuku, ve smyčce); fotka zůstává jako náhled a náhrada. */
  videoUrl?: string | null;
  size?: keyof typeof SIZES;
  /** Odkaz zpět nebo datum nahoře. */
  eyebrow?: ReactNode;
  /** Tlačítka pod textem (na tmavém pozadí). */
  children?: ReactNode;
};

// Začátek každé stránky: fotka nebo video se plynule vynořuje z tmavého podkladu (hero-fade v globals.css),
// na počítači zleva za textem, na mobilu zespodu. Pod textem je přechod tak hustý, že je bílý text čitelný
// s jakoukoliv fotkou z CMS, a zbytek fotky zůstává v plných barvách. Bez fotky v CMS se použije výchozí –
// žádná stránka nezačíná prázdnou plochou.
// Obsah vyjede postupně hned při načtení (CSS animace v globals.css, ne až po JavaScriptu).
export function Hero({ title, text, imageUrl, videoUrl, size = "page", eyebrow, children }: Props) {
  const { grid, media, title: titleSize } = SIZES[size];
  return (
    <section className="@container bg-ink text-white">
      <div className={`relative grid lg:split-grid ${grid}`}>
        <div className={`relative lg:absolute lg:inset-y-0 lg:right-0 lg:left-[calc(var(--panel)*0.5)] ${media}`}>
          <div className="absolute inset-0 overflow-hidden">
            <Image
              src={imageUrl ?? fallbackPhoto}
              // Výchozí fotka je v buildu, ne v Directusu – nemá presety šířek
              unoptimized={!imageUrl}
              alt=""
              fill
              preload
              loading="eager"
              sizes="(min-width: 1024px) 80vw, 100vw"
              className="animate-hero-zoom object-cover"
            />
            {videoUrl && <HeroVideo src={videoUrl} />}
          </div>
          {/* O pixel přes hranu fotky, jinak při výšce na zlomky pixelu (svh) prosvítá linka */}
          <div aria-hidden="true" className="hero-fade pointer-events-none absolute top-0 right-0 -bottom-px -left-px lg:bottom-0" />
        </div>
        <div className="relative -mt-14 flex flex-col justify-end px-5 pb-12 sm:px-8 lg:mt-0 lg:pt-10 lg:pr-4 lg:pb-16 lg:pl-(--edge)">
          {eyebrow && <div className="mb-auto pb-4 font-semibold lg:pb-8">{eyebrow}</div>}
          <h1 className={`animate-reveal display-heading ${titleSize}`}>{tidyText(title)}</h1>
          {text && (
            <p className="animate-reveal mt-6 max-w-[32rem] text-lg leading-relaxed text-white/90 md:text-xl md:leading-relaxed" style={revealDelay(1, 4)}>
              {tidyText(text)}
            </p>
          )}
          {children && (
            <div className="animate-reveal mt-8 flex flex-wrap gap-3" style={revealDelay(2, 4)}>
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
