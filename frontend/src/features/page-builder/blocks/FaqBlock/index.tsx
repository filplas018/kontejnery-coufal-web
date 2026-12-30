import { FaqList } from "@/components/FaqList";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import type { BlockItems } from "@/lib/directus/pages";

export function FaqBlock({ block }: { block: BlockItems["block_faq"] }) {
  return (
    <Section>
      <div className="grid gap-x-8 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow={block.eyebrow} title={block.title} stacked />
        </div>
        <div className="lg:col-span-7">
          <FaqList items={block.items ?? []} />
        </div>
      </div>
    </Section>
  );
}
