import { BulletList } from "@/components/BulletList";
import { FeatureBand } from "@/components/FeatureBand";
import { SectionHeading } from "@/components/SectionHeading";
import type { BlockItems } from "@/lib/directus/pages";

export function FeatureBandBlock({ block }: { block: BlockItems["block_feature_band"] }) {
  return (
    <FeatureBand imageUrl={block.image}>
      <SectionHeading eyebrow={block.eyebrow} title={block.title} text={block.text} tone="dark" stacked />
      {block.points && block.points.length > 0 && (
        <div className="mt-10">
          <BulletList items={block.points.map((point) => point.text)} />
        </div>
      )}
    </FeatureBand>
  );
}
