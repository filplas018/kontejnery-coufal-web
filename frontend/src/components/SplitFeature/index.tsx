import Image from "next/image";
import type { ReactNode } from "react";

import { revealDelay } from "@/lib/reveal";

type Props = {
  imageUrl: string | null;
  /** Fotka vpravo místo vlevo. */
  reverse?: boolean;
  children: ReactNode;
};

// Fotka a text vedle sebe (blok Fotka a text). Kolem fotky vykukují červené rohy (corner-marks v globals.css).
export function SplitFeature({ imageUrl, reverse = false, children }: Props) {
  return (
    <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
      {imageUrl && (
        <div data-reveal className={`relative isolate p-3 ${reverse ? "lg:order-2" : ""}`}>
          <span aria-hidden="true" className="corner-marks absolute inset-0 -z-10" />
          <div className="relative aspect-4/3 overflow-hidden bg-surface">
            <Image src={imageUrl} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      )}
      <div data-reveal style={revealDelay(1)}>
        {children}
      </div>
    </div>
  );
}
