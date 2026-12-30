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
// má výzvu jako samostatný žlutý panel vedle karty (s telefonem), víc provozoven ji má uvnitř své karty.
export async function LocationsBlock({ block }: { block: BlockItems["block_locations"] }) {
  const locations = await getLocations();
  const single = locations.length === 1;
  return (
    <Section>
      <SectionHeading eyebrow={block.eyebrow} title={block.title} />
      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        {locations.map((location) => {
          const hasCta = Boolean(location.cta_title || location.cta_text || location.cta_label);
          return single ? (
            <Fragment key={location.id}>
              <LocationCard location={location} tone="surface" />
              {hasCta && <CtaPanel location={location} />}
            </Fragment>
          ) : (
            <LocationCard key={location.id} location={location} tone="surface">
              {hasCta && (
                <div className="bg-white p-6">
                  {location.cta_title && <p className="display-heading text-3xl">{location.cta_title}</p>}
                  {location.cta_text && <p className="mt-2 text-ink/75">{location.cta_text}</p>}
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
    <div data-reveal className="relative isolate flex flex-col justify-between gap-12 overflow-hidden bg-brand p-8 text-on-brand md:p-10">
      <Wheel corner="bottom-right" tone="brand" />
      <div>
        {location.cta_title && <h3 className="display-heading text-4xl">{location.cta_title}</h3>}
        {location.cta_text && <p className="mt-4 max-w-md text-lg leading-relaxed">{location.cta_text}</p>}
      </div>
      <div className="grid justify-items-start gap-7">
        {location.phone && (
          <a
            href={phoneHref(location.phone)}
            className="display-heading text-5xl whitespace-nowrap decoration-4 underline-offset-8 hover:underline focus-visible:outline-3 focus-visible:outline-ink md:text-6xl"
          >
            {location.phone}
          </a>
        )}
        {location.cta_label && location.cta_url && (
          <ButtonLink href={location.cta_url} variant="dark" arrow>
            {location.cta_label}
          </ButtonLink>
        )}
      </div>
    </div>
  );
}
