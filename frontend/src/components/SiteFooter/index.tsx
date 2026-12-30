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

const linkClass =
  "text-white/80 decoration-brand decoration-2 underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-brand";
const headingClass = "display-heading text-2xl text-white";

// Tmavá patička s kolem v rohu: logo s telefonem a e-mailem první provozovny, služby, odkazy a adresy vedle
// sebe ve sloupcích obsahu, dole povinné údaje.
export function SiteFooter({ settings, services, locations, links, year, cookieSettings }: Props) {
  const main = locations[0];
  return (
    <footer className="relative isolate overflow-hidden bg-ink text-white">
      <Wheel corner="bottom-right" tone="dark" />
      <Container className="pt-16 pb-10 md:pt-20">
        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-5">
            {settings.logo_inverted ? (
              <Image src={settings.logo_inverted} alt={settings.site_name} width={244} height={48} unoptimized className="h-14 w-auto" />
            ) : (
              <p className="display-heading text-4xl">{settings.site_name}</p>
            )}
            {settings.footer_text && <p className="mt-6 max-w-md leading-relaxed text-white/75">{settings.footer_text}</p>}
            {main?.phone && (
              <p className="mt-8">
                <a href={phoneHref(main.phone)} className="display-heading text-4xl decoration-brand decoration-4 underline-offset-8 hover:underline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-brand">
                  {main.phone}
                </a>
              </p>
            )}
            {main?.email && (
              <p className="mt-3">
                <a href={emailHref(main.email)} className={linkClass}>
                  {main.email}
                </a>
              </p>
            )}
          </div>

          <nav aria-label="Služby" className="lg:col-span-3">
            <p className={headingClass}>Služby</p>
            <ul className="mt-5 grid gap-3">
              {services.map((service) => (
                <li key={service.id}>
                  <Link href={`/sluzby/${service.slug}`} className={linkClass}>
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Odkazy" className="lg:col-span-2">
            <p className={headingClass}>Web</p>
            <ul className="mt-5 grid gap-3">
              {links.map((item) => (
                <li key={item.id}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="grid content-start gap-10 lg:col-span-2">
            {locations.map((location) => (
              <address key={location.id} className="not-italic">
                <p className={headingClass}>{location.name}</p>
                <p className="mt-5 leading-relaxed text-white/80">
                  {location.street}
                  <br />
                  {location.city}
                </p>
                {location.map_url && (
                  <p className="mt-3">
                    <a href={location.map_url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      Ukázat na mapě
                    </a>
                  </p>
                )}
                {location.opening_hours && location.opening_hours.length > 0 && (
                  <dl className="mt-5 grid gap-3">
                    {location.opening_hours.map((row) => (
                      <div key={row.days}>
                        <dt className="text-white/65">{row.days}</dt>
                        <dd className="text-white/80">{row.hours}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </address>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-start justify-between gap-x-8 gap-y-4 border-t border-white/20 pt-8 text-sm leading-relaxed text-white/65">
          <div className="max-w-3xl">
            {settings.legal_text && <p>{settings.legal_text}</p>}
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
