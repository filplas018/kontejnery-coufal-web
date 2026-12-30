import { PriceList } from "@/components/PriceList";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import type { BlockItems } from "@/lib/directus/pages";

export function PricesBlock({ block }: { block: BlockItems["block_prices"] }) {
  return (
    <Section>
      <SectionHeading eyebrow={block.eyebrow} title={block.title} text={block.text} stacked />
      {block.groups && block.groups.length > 0 && (
        <div className="mt-10 md:mt-14">
          <PriceList groups={block.groups} />
        </div>
      )}
    </Section>
  );
}
