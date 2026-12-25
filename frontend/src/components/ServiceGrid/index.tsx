import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { ServiceIcon } from "@/components/ServiceIcon";
import type { ServiceSummary } from "@/lib/directus/services";
import { revealDelay } from "@/lib/reveal";

type Props = {
  services: ServiceSummary[];
};

// Karty služeb (3 sloupce): fotka se zkoseným rohem a ikonou v červeném čtverci, pořadové číslo,
// název, krátký popis a odkaz na stránku služby. Bílé karty s linkou fungují na bílém i šedém pozadí.
export function ServiceGrid({ services }: Props) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service, index) => (
        <li key={service.id} data-reveal style={revealDelay(index)}>
          <Link
            href={`/sluzby/${service.slug}`}
            className="group relative flex h-full flex-col bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-500"
          >
            <div className="notch relative aspect-16/10 overflow-hidden bg-ink">
              {service.image && (
                <Image
                  src={service.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              )}
              <span className="absolute bottom-0 left-0 inline-flex size-14 items-center justify-center bg-brand-500 text-white">
                <ServiceIcon name={service.icon} className="size-7" />
              </span>
            </div>
            <div className="flex flex-1 flex-col border-x border-b border-ink/10 p-7">
              <p className="font-display text-base font-semibold tracking-[0.16em] text-ink/40 tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="display-heading mt-2 text-3xl">{service.title}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-ink/70">{service.summary}</p>
              <span className="mt-6 inline-flex items-center gap-2 font-display text-lg font-semibold tracking-wide uppercase transition-colors group-hover:text-brand-700">
                Více o službě
                <ArrowRight aria-hidden="true" className="size-5 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brand-500 transition-transform duration-300 group-hover:scale-x-100"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
