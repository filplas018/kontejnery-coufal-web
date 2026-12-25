import { ArrowDown } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";

import { revealDelay } from "@/lib/reveal";

import { Container } from "@/components/Container";
import { HeroVideo } from "@/components/HeroVideo";

/** Kotva hned za hero – na ni míří šipka dolů na úvodní fotce přes celou obrazovku. */
export const CONTENT_ANCHOR = "obsah-stranky";

const SIZES = {
  // Úvodní stránka – přes celou obrazovku se šipkou dolů
  full: "min-h-svh pb-24 pt-36",
  // Hlavní stránky (Služby, Ceník, Kontakt, detail služby)
  page: "min-h-[60svh] pb-20 pt-40 md:min-h-[68svh]",
  // Nízký pruh (textové stránky, 404)
  compact: "min-h-[22rem] pb-14 pt-36 md:min-h-[26rem] md:pb-16 md:pt-44",
} as const;

const TITLE_SIZES = {
  full: "text-5xl sm:text-7xl lg:text-8xl",
  page: "text-5xl sm:text-6xl lg:text-7xl",
  compact: "text-4xl sm:text-5xl lg:text-6xl",
} as const;

type Props = {
  title: string;
  text?: string | null;
  imageUrl?: string | null;
  /** Video na pozadí přes fotku (bez zvuku, ve smyčce); fotka zůstává jako náhled a náhrada. */
  videoUrl?: string | null;
  size?: keyof typeof SIZES;
  /** Malý text nad nadpisem (např. drobečková navigace). */
  eyebrow?: ReactNode;
  /** Tlačítka pod textem. */
  children?: ReactNode;
};

// Každá stránka začíná tmavým hero – průhledná hlavička nad ním má světlé logo (SiteHeader).
// Obsah vyjede postupně hned při načtení (CSS animace v globals.css, ne až po JavaScriptu).
export function Hero({ title, text, imageUrl, videoUrl, size = "page", eyebrow, children }: Props) {
  const hasMedia = Boolean(imageUrl || videoUrl);
  return (
    <>
      <section
        className={`relative isolate flex flex-col justify-end overflow-hidden bg-ink ${hasMedia ? "" : "corrugated"} ${SIZES[size]}`}
      >
        {hasMedia && (
          <>
            {imageUrl && (
              <Image src={imageUrl} alt="" fill preload loading="eager" sizes="100vw" className="animate-hero-zoom -z-20 object-cover" />
            )}
            {videoUrl && <HeroVideo src={videoUrl} />}
            {/* Ztmavení zdola a zleva – bílý text je čitelný na jakékoliv fotce z CMS */}
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/55 to-ink/25" />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-ink/80 via-ink/30 to-transparent" />
          </>
        )}
        <Container>
          {eyebrow && <div className="animate-reveal mb-6 font-display text-lg font-semibold tracking-wide text-white/75 uppercase">{eyebrow}</div>}
          <span aria-hidden="true" className="animate-reveal mb-7 block h-2 w-16 bg-brand-500" />
          <h1 className={`animate-reveal display-heading max-w-5xl text-white ${TITLE_SIZES[size]}`}>{title}</h1>
          {text && (
            <p className="animate-reveal mt-7 max-w-2xl text-lg leading-relaxed text-white/85 md:text-xl" style={revealDelay(1, 4)}>
              {text}
            </p>
          )}
          {children && (
            <div className="animate-reveal mt-10 flex flex-wrap gap-4" style={revealDelay(2, 4)}>
              {children}
            </div>
          )}
          {size === "full" && (
            <a
              href={`#${CONTENT_ANCHOR}`}
              aria-label="Posunout na obsah"
              style={revealDelay(3, 4)}
              className="animate-reveal mt-14 inline-flex size-12 items-center justify-center border-2 border-white/50 text-white transition-colors hover:border-white hover:bg-white hover:text-ink"
            >
              <ArrowDown aria-hidden="true" className="size-5" />
            </a>
          )}
        </Container>
        {/* Červený pruh na spodní hraně – navazuje na linku nad nadpisem a odděluje hero od obsahu */}
        <span aria-hidden="true" className="absolute bottom-0 left-0 h-2 w-[clamp(6rem,28vw,22rem)] bg-brand-500" />
      </section>
      {size === "full" && <div id={CONTENT_ANCHOR} />}
    </>
  );
}
