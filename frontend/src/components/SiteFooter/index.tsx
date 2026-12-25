import { ArrowUpRight, Mail, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/Container";
import { Wheel } from "@/components/Wheel";
import { CookieSettingsButton } from "@/features/cookie-consent/CookieSettingsButton";
import type { LocationItem } from "@/lib/directus/collections";
import type { MenuLink } from "@/lib/directus/menu";
import type { ServiceSummary } from "@/lib/directus/services";
import type { SiteSettings } from "@/lib/directus/settings";
import { emailHref, phoneHref } from "@/lib/contact";

type Props = {
  settings: SiteSettings;
  services: ServiceSummary[];
  locations: LocationItem[];
  /** Odkazy menu z CMS (Menu → Patička). */
  links: MenuLink[];
  year: number;
  /** Odkaz Nastavení cookies – jen když web používá nástroje vyžadující souhlas (GTM). */
  cookieSettings: boolean;
};

const linkClass = "text-white/70 transition-colors hover:text-brand-400";
const headingClass = "text-sm font-semibold tracking-[0.14em] text-white uppercase";

// Tmavá patička s kolem v rohu: nahoře logo a velký telefon první provozovny, pod tím služby,
// odkazy a adresy, dole povinné údaje.
export function SiteFooter({ settings, services, locations, links, year, cookieSettings }: Props) {
  const main = locations[0];
  return (
    <footer className="relative isolate overflow-hidden bg-ink text-white">
      <Wheel corner="bottom-right" tone="dark" />
      <span aria-hidden="true" className="absolute top-0 left-0 h-2 w-[clamp(6rem,28vw,22rem)] bg-brand-500" />
      <Container className="py-20">
        <div className="grid gap-10 border-b border-white/10 pb-14 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            {settings.logo_inverted ? (
              <Image src={settings.logo_inverted} alt={settings.site_name} width={209} height={48} unoptimized className="h-14 w-auto" />
            ) : (
              <p className="display-heading text-4xl">{settings.site_name}</p>
            )}
            {settings.footer_text && <p className="mt-6 max-w-md text-lg leading-relaxed text-white/65">{settings.footer_text}</p>}
          </div>
          {main && (main.phone || main.email) && (
            <div className="grid gap-3 lg:justify-items-end">
              {main.phone && (
                <a
                  href={phoneHref(main.phone)}
                  className="display-heading inline-flex items-center gap-4 text-3xl tabular-nums transition-colors hover:text-brand-400 sm:text-4xl"
                >
                  <span className="inline-flex size-12 items-center justify-center bg-brand-500 text-white">
                    <Phone aria-hidden="true" className="size-6" />
                  </span>
                  {main.phone}
                </a>
              )}
              {main.email && (
                <a href={emailHref(main.email)} className={`inline-flex items-center gap-2 text-lg ${linkClass}`}>
                  <Mail aria-hidden="true" className="size-5" />
                  {main.email}
                </a>
              )}
            </div>
          )}
        </div>

        <div className="mt-14 grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.2fr]">
          <nav aria-label="Služby">
            <p className={headingClass}>Služby</p>
            <ul className="mt-5 grid gap-2.5">
              {services.map((service) => (
                <li key={service.id}>
                  <Link href={`/sluzby/${service.slug}`} className={linkClass}>
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Odkazy">
            <p className={headingClass}>Web</p>
            <ul className="mt-5 grid gap-2.5">
              {links.map((item) => (
                <li key={item.id}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="grid gap-8">
            {locations.map((location) => (
              <address key={location.id} className="not-italic">
                <p className={headingClass}>{location.name}</p>
                <p className="mt-5 leading-relaxed text-white/70">
                  {location.street}
                  <br />
                  {location.city}
                </p>
                {location.map_url && (
                  <a
                    href={location.map_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-2 inline-flex items-center gap-1 font-medium ${linkClass}`}
                  >
                    Ukázat na mapě
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </a>
                )}
                {location.opening_hours && location.opening_hours.length > 0 && (
                  <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-5 gap-y-1 text-sm">
                    {location.opening_hours.map((row) => (
                      <div key={row.days} className="contents">
                        <dt className="text-white/55">{row.days}</dt>
                        <dd className="text-white/85">{row.hours}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </address>
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-4 border-t border-white/10 pt-8 text-sm text-white/50 md:grid-cols-[1fr_auto] md:items-start">
          <div>
            {settings.legal_text && <p className="max-w-3xl leading-relaxed">{settings.legal_text}</p>}
            <p className="mt-2">
              © {year} {settings.site_name}
            </p>
          </div>
          {cookieSettings && <CookieSettingsButton />}
        </div>
      </Container>
    </footer>
  );
}
