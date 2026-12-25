import Image from "next/image";

import { revealDelay } from "@/lib/reveal";

export type ImageTile = { id: number; title: string; text?: string | null; image: string | null };
export type ImageTilesVariant = "overlay" | "cards";

type Props = {
  tiles: ImageTile[];
  /** overlay = text přes fotku (do tmavé sekce), cards = fotka nad textem. */
  variant: ImageTilesVariant;
};

const SIZES = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw";

// Fotodlaždice z bloku Fotodlaždice v CMS – typy zákazníků, sortiment, reference…
export function ImageTiles({ tiles, variant }: Props) {
  return variant === "overlay" ? <OverlayTiles tiles={tiles} /> : <CardTiles tiles={tiles} />;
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
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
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
              className="-z-20 object-cover opacity-75 transition duration-700 group-hover:scale-105 group-hover:opacity-90"
            />
          )}
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/55 to-transparent" />
          <span
            aria-hidden="true"
            className="mb-5 block h-1.5 w-12 bg-brand-500 transition-[width] duration-500 group-hover:w-20"
          />
          <h3 className="display-heading text-2xl text-white">{tile.title}</h3>
          {tile.text && <p className="mt-3 max-w-md leading-relaxed text-white/80">{tile.text}</p>}
        </li>
      ))}
    </ul>
  );
}

function CardTiles({ tiles }: { tiles: ImageTile[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {tiles.map((tile, index) => (
        <li key={tile.id} data-reveal style={revealDelay(index)} className="group flex flex-col bg-white text-ink">
          <div className="notch relative aspect-3/2 overflow-hidden bg-ink-soft">
            {tile.image && (
              <Image
                src={tile.image}
                alt=""
                fill
                sizes={SIZES}
                className="object-cover transition duration-500 group-hover:scale-105"
              />
            )}
          </div>
          <div className="flex-1 border-x border-b border-ink/10 p-7">
            <span aria-hidden="true" className="block h-1.5 w-12 bg-brand-500" />
            <h3 className="display-heading mt-5 text-2xl">{tile.title}</h3>
            {tile.text && <p className="mt-3 leading-relaxed text-ink/70">{tile.text}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}
