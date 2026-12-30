import { CtaBanner } from "@/components/CtaBanner";
import { getLocations } from "@/lib/directus/collections";
import type { BlockItems } from "@/lib/directus/pages";

// Telefon je první provozovny (pořadí v Obsah → Provozovny), stejně jako v hlavičce
export async function CtaBlock({ block }: { block: BlockItems["block_cta"] }) {
  const [main] = await getLocations();
  return (
    <CtaBanner title={block.title} text={block.text} label={block.button_label} href={block.button_url} phone={main?.phone} />
  );
}
