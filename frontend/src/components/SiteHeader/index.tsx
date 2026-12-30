"use client";

import { Menu, Phone, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { phoneHref } from "@/lib/contact";
import type { MenuLink } from "@/lib/directus/menu";

import { isActive } from "./navigation";

type Props = {
  siteName: string;
  logoUrl: string | null;
  /** Odkazy menu z CMS (Menu → Hlavička). */
  links: MenuLink[];
  ctaLabel: string | null;
  ctaUrl: string | null;
  phone: string | null;
};

// Aktivní a najetý odkaz podtrhne žlutá linka, která vyjede zleva
const NAV_LINK =
  "relative block py-2 text-lg font-semibold after:absolute after:inset-x-0 after:bottom-0 after:h-1 after:origin-left after:scale-x-0 after:bg-brand after:transition-transform hover:after:scale-x-100 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-ink aria-[current=page]:after:scale-x-100";
const CTA =
  "items-center justify-center bg-brand px-6 text-lg leading-tight font-bold text-on-brand transition-colors hover:bg-ink hover:text-brand focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-ink";

// Bílá hlavička zůstává při scrollu nahoře. Telefon je vidět pořád – kontejner si lidé objednávají hlavně
// telefonem; na mobilu je z něj tlačítko se sluchátkem.
export function SiteHeader({ siteName, logoUrl, links, ctaLabel, ctaUrl, phone }: Props) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/15 bg-white text-ink">
      <div className="mx-auto flex h-16 w-full max-w-site items-stretch justify-between gap-4 pl-5 sm:gap-6 sm:pl-8 md:h-20 lg:px-10">
        <Link
          href="/"
          className="flex shrink-0 items-center max-sm:min-w-0 max-sm:shrink focus-visible:outline-3 focus-visible:outline-ink"
          onClick={() => setMenuOpen(false)}
        >
          {logoUrl ? (
            // SVG logo z CMS – bez transformací Directusu (unoptimized)
            <Image src={logoUrl} alt={siteName} width={244} height={48} unoptimized className="h-auto max-h-9 w-auto max-w-full md:max-h-11" />
          ) : (
            <span className="display-heading text-3xl">{siteName}</span>
          )}
        </Link>

        <nav aria-label="Hlavní navigace" className="hidden items-center md:flex">
          <ul className="flex items-center gap-8 lg:gap-10">
            {links.map((item) => (
              <li key={item.id}>
                <Link href={item.href} aria-current={isActive(pathname, item.href) ? "page" : undefined} className={NAV_LINK}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-stretch max-sm:shrink-0 lg:gap-8">
          {phone && (
            <a
              href={phoneHref(phone)}
              className="inline-flex min-w-16 items-center justify-center gap-2.5 bg-brand font-display text-3xl font-extrabold whitespace-nowrap focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-ink md:bg-transparent lg:min-w-0"
            >
              <Phone aria-hidden="true" className="size-6 fill-current stroke-none lg:size-5" />
              <span className="sr-only lg:not-sr-only">{phone}</span>
            </a>
          )}
          {ctaLabel && ctaUrl && (
            <Link href={ctaUrl} className={`hidden md:inline-flex ${CTA}`}>
              {ctaLabel}
            </Link>
          )}
          <button
            type="button"
            className="inline-flex w-16 items-center justify-center focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-ink md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobilni-menu"
            aria-label={menuOpen ? "Zavřít menu" : "Otevřít menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" className="size-7" /> : <Menu aria-hidden="true" className="size-7" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobilni-menu"
          aria-label="Mobilní navigace"
          className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto border-t border-ink/15 bg-white px-5 pt-4 pb-8 sm:px-8 md:hidden"
        >
          <ul>
            {links.map((item) => (
              <li key={item.id} className="border-b border-ink/15">
                <Link
                  href={item.href}
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  className="display-heading block py-5 text-5xl decoration-brand decoration-4 underline-offset-8 aria-[current=page]:underline"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-3">
            {ctaLabel && ctaUrl && (
              <Link href={ctaUrl} className={`inline-flex min-h-14 ${CTA}`} onClick={() => setMenuOpen(false)}>
                {ctaLabel}
              </Link>
            )}
            {phone && (
              <a
                href={phoneHref(phone)}
                className="inline-flex min-h-14 items-center justify-center gap-3 border-2 border-ink font-display text-3xl font-extrabold"
              >
                <Phone aria-hidden="true" className="size-5 fill-current stroke-none" />
                {phone}
              </a>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
