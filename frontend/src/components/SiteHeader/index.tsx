"use client";

import { Menu, Phone, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { phoneHref } from "@/lib/contact";
import type { MenuLink } from "@/lib/directus/menu";

import { isActive } from "./navigation";
import { useScrolled } from "./useScrolled";

const SCROLL_THRESHOLD = 24;

type Props = {
  siteName: string;
  logoUrl: string | null;
  logoInvertedUrl: string | null;
  /** Odkazy menu z CMS (Menu → Hlavička). */
  links: MenuLink[];
  ctaLabel: string | null;
  ctaUrl: string | null;
  phone: string | null;
};

// Aktivní a najetý odkaz podtrhne červená linka, která vyjede zleva
const NAV_LINK =
  "relative block py-2 font-display text-lg font-semibold tracking-wide uppercase transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[3px] after:origin-left after:scale-x-0 after:bg-brand-500 after:transition-transform hover:after:scale-x-100 aria-[current=page]:after:scale-x-100";
const CTA =
  "bg-brand-500 px-6 py-3 font-display text-lg leading-none font-semibold tracking-wide text-on-brand uppercase transition-colors hover:bg-brand-600";

// Nad tmavým hero průhledná se světlým logem, po odscrollování (nebo s otevřeným menu) bílá s tmavým logem.
// Telefon je na počítači vidět pořád – kontejner si lidé objednávají hlavně telefonem.
export function SiteHeader({ siteName, logoUrl, logoInvertedUrl, links, ctaLabel, ctaUrl, phone }: Props) {
  const pathname = usePathname();
  const scrolled = useScrolled(SCROLL_THRESHOLD);
  const [menuOpen, setMenuOpen] = useState(false);
  const solid = scrolled || menuOpen;
  const logo = solid ? logoUrl : logoInvertedUrl;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${solid ? "border-ink/10 bg-white text-ink" : "border-white/15 bg-transparent text-white"}`}
    >
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" className="shrink-0" onClick={() => setMenuOpen(false)}>
          {logo ? (
            // SVG logo z CMS – bez transformací Directusu (unoptimized)
            <Image src={logo} alt={siteName} width={176} height={48} unoptimized className="h-10 w-auto sm:h-11" />
          ) : (
            <span className="font-display text-3xl font-bold uppercase">{siteName}</span>
          )}
        </Link>

        <nav aria-label="Hlavní navigace" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {links.map((item) => (
              <li key={item.id}>
                <Link href={item.href} aria-current={isActive(pathname, item.href) ? "page" : undefined} className={NAV_LINK}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-5">
          {phone && (
            <a
              href={phoneHref(phone)}
              className={`hidden items-center gap-2.5 font-display text-xl font-semibold tracking-wide whitespace-nowrap transition-colors lg:inline-flex ${solid ? "hover:text-brand-700" : "hover:text-brand-400"}`}
            >
              <Phone aria-hidden="true" className="size-5 text-brand-500" />
              {phone}
            </a>
          )}
          {ctaLabel && ctaUrl && (
            <Link href={ctaUrl} className={`hidden sm:inline-block ${CTA}`}>
              {ctaLabel}
            </Link>
          )}
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center md:hidden"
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
        <nav id="mobilni-menu" aria-label="Mobilní navigace" className="border-t border-ink/10 bg-white md:hidden">
          <ul className="grid px-5 py-4">
            {links.map((item) => (
              <li key={item.id} className="border-b border-ink/10 last:border-0">
                <Link
                  href={item.href}
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  className="block py-4 font-display text-3xl font-bold uppercase aria-[current=page]:text-brand-700"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="grid gap-3 border-t border-ink/10 px-5 py-5 sm:grid-cols-2">
            {ctaLabel && ctaUrl && (
              <Link href={ctaUrl} className={`text-center ${CTA}`} onClick={() => setMenuOpen(false)}>
                {ctaLabel}
              </Link>
            )}
            {phone && (
              <a
                href={phoneHref(phone)}
                className="inline-flex items-center justify-center gap-2 border-2 border-ink px-6 py-2.5 font-display text-lg font-semibold tracking-wide"
              >
                <Phone aria-hidden="true" className="size-4" />
                {phone}
              </a>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
