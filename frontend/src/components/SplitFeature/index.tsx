import Image from "next/image";
import type { ReactNode } from "react";

type Props = {
  imageUrl: string | null;
  /** Fotka vpravo místo vlevo. */
  reverse?: boolean;
  children: ReactNode;
};

// Fotka a text vedle sebe (blok Fotka a text): fotka sedm sloupců, text zbylých pět.
export function SplitFeature({ imageUrl, reverse = false, children }: Props) {
  return (
    <div className="grid items-center gap-x-8 gap-y-10 lg:grid-cols-12">
      {imageUrl && (
        <div data-reveal className={`relative aspect-3/2 overflow-hidden bg-ink/10 lg:col-span-7 ${reverse ? "lg:order-2" : ""}`}>
          <Image src={imageUrl} alt="" fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
        </div>
      )}
      <div className={`lg:col-span-5 ${reverse ? "lg:pr-8" : "lg:pl-8"}`}>
        {children}
      </div>
    </div>
  );
}
