import type { CSSProperties } from "react";

import { Price } from "@/components/Price";
import { PriceContainer } from "@/components/PriceContainer";
import { tidyText } from "@/lib/typography";

export type PriceGroup = {
  title: string;
  items: { name: string; price: string; detail?: string | null }[];
};

type Props = {
  groups: PriceGroup[];
};

// Ceník na boku kontejneru (blok Ceník): skupiny vedle sebe mezi žebry. Řádky mají všechny skupiny společné
// (subgrid), takže linky a ceny sedí v jedné rovině, i když se některý název zalomí. Ceny končí na stejné svislici.
export function PriceList({ groups }: Props) {
  const rows = Math.max(...groups.map((group) => group.items.length));
  return (
    <PriceContainer>
      <div
        style={{ "--groups": groups.length, "--rows": rows + 1 } as CSSProperties}
        className="container-ribs grid lg:grid-cols-[repeat(var(--groups),minmax(0,1fr))]"
      >
        {groups.map((group) => (
          <section
            key={group.title}
            className="px-5 pt-7 pb-4 sm:px-7 lg:row-span-(--rows) lg:grid lg:grid-rows-subgrid lg:px-6 lg:pt-9 lg:pb-6 xl:px-8"
          >
            <h3 className="display-heading pb-5 text-3xl md:text-4xl">{tidyText(group.title)}</h3>
            <dl className="lg:row-span-(--items) lg:grid lg:grid-rows-subgrid" style={{ "--items": rows } as CSSProperties}>
              {group.items.map((item) => (
                <div
                  key={item.name}
                  className="grid grid-cols-[1fr_auto] content-start items-baseline gap-x-4 border-t border-white/20 py-4"
                >
                  <dt className="text-lg leading-snug font-semibold text-balance">{tidyText(item.name)}</dt>
                  <dd className="display-heading text-4xl text-brand">
                    <Price value={item.price} />
                  </dd>
                  {item.detail && <dd className="col-span-2 text-white/70">{tidyText(item.detail)}</dd>}
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </PriceContainer>
  );
}
