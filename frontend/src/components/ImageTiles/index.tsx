import Image from "next/image";

import { LoadedContainers } from "@/components/LoadedContainers";
import { revealDelay } from "@/lib/reveal";
import { tidyText } from "@/lib/typography";

export type ImageTile = { id: number; title: string; text?: string | null; image: string | null };
export type ImageTilesVariant = "containers" | "overlay" | "cards";

type Props = {
  tiles: ImageTile[];
  /** containers = fotka jako náklad v kontejneru, overlay = text přes fotku, cards = fotka nad textem. */
  variant: ImageTilesVariant;
};

const SIZES = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw";

const VARIANTS = { containers: LoadedContainers, overlay: OverlayTiles, cards: CardTiles };

// Fotodlaždice z bloku Fotodlaždice v CMS – druhy odpadu, typy zákazníků, sortiment, reference…
export function ImageTiles({ tiles, variant }: Props) {
  const Tiles = VARIANTS[variant];
  return <Tiles tiles={tiles} />;
}

/**
 * Šířka dlaždice v mřížce o 12 sloupcích: 4 nebo 8 dlaždic po čtyřech v řadě, jinak řady po třech
 * a zbylé dlaždice poslední řady se roztáhnou (1 = celá šířka, 2 = poloviny).
 */
function overlaySpan(index: number, count: number): string {
  if (count % 4 === 0) {
    return "lg:col-span-3";
  }
  const lastRow = count % 3;
  if (index < count - lastRow) {
    return "lg:col-span-4";
  }
  return lastRow === 1 ? "lg:col-span-12" : "lg:col-span-6";
}

function OverlayTiles({ tiles }: { tiles: ImageTile[] }) {
  return (
    <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-12">
      {tiles.map((tile, index) => (
        <li
          key={tile.id}
          data-reveal
          style={revealDelay(index)}
          className={`group relative isolate flex min-h-96 flex-col justify-end overflow-hidden bg-ink-soft p-7 ${overlaySpan(index, tiles.length)}`}
        >
          {tile.image && (
            <Image
              src={tile.image}
              alt=""
              fill
              sizes={SIZES}
              className="-z-20 object-cover transition duration-700 group-hover:scale-[1.03]"
            />
          )}
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/60 to-transparent" />
          <h3 className="display-heading text-4xl text-white">{tile.title}</h3>
          {tile.text && <p className="mt-3 max-w-md leading-relaxed text-white/85">{tidyText(tile.text)}</p>}
        </li>
      ))}
    </ul>
  );
}

function CardTiles({ tiles }: { tiles: ImageTile[] }) {
  return (
    <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {tiles.map((tile, index) => (
        <li key={tile.id} data-reveal style={revealDelay(index)} className="group">
          <div className="relative aspect-3/2 overflow-hidden bg-ink-soft">
            {tile.image && (
              <Image
                src={tile.image}
                alt=""
                fill
                sizes={SIZES}
                className="object-cover transition duration-500 group-hover:scale-[1.03]"
              />
            )}
          </div>
          <h3 className="display-heading mt-6 text-4xl">{tile.title}</h3>
          {tile.text && <p className="mt-3 leading-relaxed text-current/75">{tidyText(tile.text)}</p>}
        </li>
      ))}
    </ul>
  );
}
