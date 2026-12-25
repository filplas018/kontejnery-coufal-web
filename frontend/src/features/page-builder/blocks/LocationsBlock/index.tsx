import { Phone } from "lucide-react";
import { Fragment } from "react";

import { ButtonLink } from "@/components/ButtonLink";
import { LocationCard } from "@/components/LocationCard";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { Wheel } from "@/components/Wheel";
import { phoneHref } from "@/lib/contact";
import { getLocations, type LocationItem } from "@/lib/directus/collections";
import type { BlockItems } from "@/lib/directus/pages";

// Karty všech provozoven (Obsah → Provozovny) s jejich výzvou – např. odkaz na formulář. Jediná provozovna
// má výzvu jako samostatný tmavý panel vedle karty (s telefonem), víc provozoven ji má uvnitř své karty.
export async function LocationsBlock({ block }: { block: BlockItems["block_locations"] }) {
  const locations = await getLocations();
  const single = locations.length === 1;
  return (
    <Section background="surface">
      <SectionHeading eyebrow={block.eyebrow} title={block.title} />
      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        {locations.map((location) => {
          const hasCta = Boolean(location.cta_title || location.cta_text || location.cta_label);
          return single ? (
            <Fragment key={location.id}>
              <LocationCard location={location} />
              {hasCta && <CtaPanel location={location} />}
            </Fragment>
          ) : (
            <LocationCard key={location.id} location={location}>
              {hasCta && (
                <div className="border-t-4 border-brand-500 bg-surface p-6">
                  {location.cta_title && <p className="text-lg font-semibold">{location.cta_title}</p>}
                  {location.cta_text && <p className="mt-2 text-ink/70">{location.cta_text}</p>}
                  {location.cta_label && location.cta_url && (
                    <ButtonLink href={location.cta_url} arrow className="mt-5">
                      {location.cta_label}
                    </ButtonLink>
                  )}
                </div>
              )}
            </LocationCard>
          );
        })}
      </div>
    </Section>
  );
}

function CtaPanel({ location }: { location: LocationItem }) {
  return (
    <div data-reveal className="relative isolate flex flex-col justify-between gap-10 overflow-hidden bg-ink p-8 text-white md:p-10">
      <Wheel corner="bottom-right" tone="dark" />
      <div>
        {location.cta_title && <h3 className="display-heading text-3xl md:text-4xl">{location.cta_title}</h3>}
        {location.cta_text && <p className="mt-5 text-lg leading-relaxed text-white/75">{location.cta_text}</p>}
      </div>
      <div className="grid gap-6">
        {location.phone && (
          <a
            href={phoneHref(location.phone)}
            className="display-heading inline-flex items-center gap-4 text-2xl tabular-nums transition-colors hover:text-brand-400 md:text-3xl"
          >
            <span className="inline-flex size-12 items-center justify-center bg-brand-500">
              <Phone aria-hidden="true" className="size-6" />
            </span>
            {location.phone}
          </a>
        )}
        {location.cta_label && location.cta_url && (
          <ButtonLink href={location.cta_url} arrow className="justify-self-start">
            {location.cta_label}
          </ButtonLink>
        )}
      </div>
    </div>
  );
}
