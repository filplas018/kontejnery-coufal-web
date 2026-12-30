import { Clock, Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";

import type { LocationItem } from "@/lib/directus/collections";
import { emailHref, phoneHref } from "@/lib/contact";

const TONES = { light: "bg-white text-ink", surface: "bg-surface text-ink", dark: "bg-ink text-white" } as const;

type Props = {
  location: LocationItem;
  /** Barva karty: light na šedém, surface na bílém, dark na obojím. */
  tone?: keyof typeof TONES;
  /** Nadpis karty – bez něj se použije název provozovny. */
  title?: string;
  children?: ReactNode;
};

// Adresa, telefon, e-mail a otevírací doba provozovny (Obsah → Provozovny v CMS).
export function LocationCard({ location, tone = "light", title, children }: Props) {
  const dark = tone === "dark";
  const muted = dark ? "text-white/75" : "text-ink/75";
  const icon = `mt-0.5 size-6 shrink-0 ${dark ? "text-brand" : "text-ink"}`;
  const link = "font-semibold underline decoration-brand decoration-[3px] underline-offset-4 hover:decoration-current";
  const address = [location.street, location.city].filter(Boolean).join(", ");

  return (
    <div data-reveal className={`p-8 md:p-10 ${TONES[tone]}`}>
      <h3 className="display-heading text-4xl">{title ?? location.name}</h3>
      <ul className="mt-7 grid gap-5 text-lg">
        {address && (
          <li className="flex gap-4">
            <MapPin aria-hidden="true" className={icon} />
            <span>
              <span className="sr-only">Adresa: </span>
              {location.map_url ? (
                <a href={location.map_url} className={link} target="_blank" rel="noopener noreferrer">
                  {address}
                </a>
              ) : (
                address
              )}
            </span>
          </li>
        )}
        {location.phone && (
          <li className="flex gap-4">
            <Phone aria-hidden="true" className={icon} />
            <a href={phoneHref(location.phone)} className={link}>
              <span className="sr-only">Telefon: </span>
              {location.phone}
            </a>
          </li>
        )}
        {location.email && (
          <li className="flex gap-4">
            <Mail aria-hidden="true" className={icon} />
            <a href={emailHref(location.email)} className={`${link} min-w-0 break-words`}>
              <span className="sr-only">E-mail: </span>
              {location.email}
            </a>
          </li>
        )}
      </ul>
      {location.opening_hours && location.opening_hours.length > 0 && (
        <div className="mt-7 flex gap-4 border-t border-current/20 pt-7 text-lg">
          <Clock aria-hidden="true" className={icon} />
          <div>
            <p className="font-semibold">Otevírací doba</p>
            <dl className="mt-2 grid gap-x-6 gap-y-1 sm:grid-cols-[auto_1fr] sm:gap-y-1.5">
              {location.opening_hours.map((row) => (
                <div key={row.days} className="contents">
                  <dt className={muted}>{row.days}</dt>
                  <dd>{row.hours}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      )}
      {location.note && <p className={`mt-7 leading-relaxed ${muted}`}>{location.note}</p>}
      {children && <div className="mt-8">{children}</div>}
    </div>
  );
}
