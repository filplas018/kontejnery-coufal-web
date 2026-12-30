import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { ServiceIcon } from "@/components/ServiceIcon";
import type { ServiceSummary } from "@/lib/directus/services";
import { revealDelay } from "@/lib/reveal";
import { tidyText } from "@/lib/typography";

type Props = {
  services: ServiceSummary[];
};

/**
 * První služba dostane velkou kartu přes 2 × 2 pole mřížky, jen když s ní ostatní karty zaplní celé řady
 * o třech (3, 6, 9… služeb) – jinak by na konci zůstala díra a všechny karty jsou stejné.
 */
function hasFeaturedCard(count: number): boolean {
  return count > 0 && count % 3 === 0;
}

// Karty služeb: fotka, název s ikonou, krátký popis a odkaz na stránku služby. Hlavní služba (první v pořadí
// z CMS) má žlutý panel a na počítači fotku přes dvě řady. Karty v jedné řadě jsou stejně vysoké.
export function ServiceGrid({ services }: Props) {
  const featuredCard = hasFeaturedCard(services.length);
  return (
    <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service, index) => {
        const featured = featuredCard && index === 0;
        return (
          <li key={service.id} data-reveal style={revealDelay(index)} className={featured ? "lg:col-span-2 lg:row-span-2" : ""}>
            <Link
              href={`/sluzby/${service.slug}`}
              className="group flex h-full flex-col focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              <div className={`relative overflow-hidden bg-ink/10 ${featured ? "aspect-3/2 lg:aspect-auto lg:flex-1" : "aspect-3/2"}`}>
                {service.image && (
                  <Image
                    src={service.image}
                    alt=""
                    fill
                    sizes={featured ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
                    className="object-cover transition duration-700 group-hover:scale-[1.03]"
                  />
                )}
              </div>
              <div
                className={
                  featured
                    ? "flex flex-1 flex-col gap-x-8 gap-y-3 bg-brand p-7 text-on-brand lg:grid lg:flex-none lg:grid-cols-2 lg:items-end lg:p-9"
                    : "flex flex-1 flex-col bg-white p-7 text-ink"
                }
              >
                <h3 className={`display-heading flex items-start justify-between gap-4 text-4xl ${featured ? "lg:text-section" : ""}`}>
                  {tidyText(service.title)}
                  <ServiceIcon name={service.icon} className={`-mt-0.5 size-9 shrink-0 ${featured ? "lg:hidden" : ""}`} />
                </h3>
                <div className="flex flex-1 flex-col items-start">
                  <p className={`flex-1 leading-relaxed ${featured ? "lg:text-lg" : "mt-3 text-ink/75"}`}>{tidyText(service.summary)}</p>
                  <span
                    className={`mt-5 inline-flex items-center gap-2 border-b-[3px] pb-1 font-bold ${featured ? "border-ink" : "border-brand"}`}
                  >
                    Více o službě
                    <ArrowRight aria-hidden="true" className="size-5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
