import { ButtonLink } from "@/components/ButtonLink";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { Stats } from "@/components/Stats";
import type { BlockItems } from "@/lib/directus/pages";

// Tlačítko je na počítači vpravo nad kontejnerem s čísly, na mobilu až pod ním.
export function StatsBlock({ block }: { block: BlockItems["block_stats"] }) {
  return (
    <Section>
      <div className="grid gap-x-8 gap-y-10 md:grid-cols-[1fr_auto] md:gap-y-14">
        <SectionHeading eyebrow={block.eyebrow} title={block.title} text={block.text} stacked />
        {block.stats && block.stats.length > 0 && (
          <div className="md:col-span-2 md:row-start-2">
            <Stats items={block.stats} />
          </div>
        )}
        {block.button_label && block.button_url && (
          <div className="self-end md:col-start-2 md:row-start-1">
            <ButtonLink href={block.button_url} variant="outline" arrow>
              {block.button_label}
            </ButtonLink>
          </div>
        )}
      </div>
    </Section>
  );
}
