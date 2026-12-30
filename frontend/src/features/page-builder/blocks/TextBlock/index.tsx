import { ButtonLink } from "@/components/ButtonLink";
import { LocationCard } from "@/components/LocationCard";
import { Markdown } from "@/components/Markdown";
import { Section, toneOf } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import type { BlockItems } from "@/lib/directus/pages";

// Nadpis a text z Markdownu: pod sebou, nebo nadpis v pěti sloupcích vlevo a text v sedmi vpravo;
// volitelně karta provozovny vedle.
export function TextBlock({ block }: { block: BlockItems["block_text"] }) {
  const tone = toneOf(block.background);
  const split = block.layout === "split";
  return (
    <Section background={block.background}>
      <div className="grid gap-x-8 gap-y-12 lg:grid-cols-12">
        <div
          className={`${block.location ? "lg:col-span-8" : "lg:col-span-12"} grid content-start gap-x-8 gap-y-10 ${split ? "lg:grid-cols-12" : ""}`}
        >
          {(block.eyebrow || block.title) && (
            <div className={split ? "lg:col-span-5" : ""}>
              <SectionHeading eyebrow={block.eyebrow} title={block.title} tone={tone} stacked />
            </div>
          )}
          <div
            data-reveal
            className={`text-lg ${split ? "lg:col-span-7 lg:col-start-6" : "max-w-[55rem]"} ${tone === "dark" ? "prose-on-dark text-white/80" : "text-ink/80"}`}
          >
            {block.text && <Markdown content={block.text} />}
            {block.button_label && block.button_url && (
              <ButtonLink href={block.button_url} variant={tone === "dark" ? "outline-light" : "outline"} arrow className="mt-8">
                {block.button_label}
              </ButtonLink>
            )}
          </div>
        </div>
        {block.location && (
          <div className="self-start lg:col-span-4">
            <LocationCard location={block.location} tone={(block.background ?? "white") === "white" ? "surface" : "light"} />
          </div>
        )}
      </div>
    </Section>
  );
}
