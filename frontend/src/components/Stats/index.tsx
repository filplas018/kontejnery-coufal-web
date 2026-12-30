import { Price } from "@/components/Price";
import { PriceContainer } from "@/components/PriceContainer";
import { tidyText } from "@/lib/typography";

type Props = {
  items: { value: string; label: string }[];
};

// Velká čísla na boku kontejneru (blok Text s čísly), každé ve svém poli mezi žebry. Na mobilu řádky
// jako v ceníku: popisek vlevo, číslo vpravo.
export function Stats({ items }: Props) {
  return (
    <PriceContainer>
      <dl className="container-ribs grid sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <div
            key={`${item.value}-${item.label}`}
            className="flex items-center justify-between gap-5 px-5 py-5 sm:flex-col-reverse sm:items-start sm:justify-end sm:gap-3 sm:px-7 sm:py-9 lg:px-6 xl:px-8 xl:py-11"
          >
            <dt className="leading-snug text-balance text-white/80 sm:text-lg">{tidyText(item.label)}</dt>
            <dd className="display-heading text-4xl text-brand sm:text-6xl lg:text-5xl xl:text-7xl">
              <Price value={item.value} />
            </dd>
          </div>
        ))}
      </dl>
    </PriceContainer>
  );
}
