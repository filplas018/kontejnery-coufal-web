import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { ServiceIcon } from "@/components/ServiceIcon";
import type { ServiceSummary } from "@/lib/directus/services";
import { tidyText } from "@/lib/typography";

type Props = {
  services: ServiceSummary[];
};

// Přehled služeb v řádcích bez fotek – „Další služby“ na stránce jednotlivé služby.
export function ServiceList({ services }: Props) {
  return (
    <ul className="border-t-[3px] border-ink">
      {services.map((service) => (
        <li key={service.id} data-reveal className="border-b border-ink/20">
          <Link
            href={`/sluzby/${service.slug}`}
            className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-5 gap-y-2 py-6 transition-colors hover:bg-brand focus-visible:outline-3 focus-visible:outline-ink lg:grid-cols-12 lg:gap-x-8"
          >
            <span className="flex items-center gap-5 lg:col-span-5 lg:col-start-1">
              <ServiceIcon name={service.icon} className="size-9 shrink-0 transition-transform group-hover:translate-x-3" />
              <span className="display-heading text-3xl transition-transform group-hover:translate-x-3 md:text-4xl">{service.title}</span>
            </span>
            <span className="col-span-3 row-start-2 leading-relaxed text-ink/75 group-hover:text-ink lg:col-span-6 lg:col-start-6 lg:row-start-1">
              {tidyText(service.summary)}
            </span>
            <ArrowRight
              aria-hidden="true"
              className="col-start-3 row-start-1 size-7 justify-self-end transition-transform group-hover:-translate-x-3 lg:col-start-12"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
