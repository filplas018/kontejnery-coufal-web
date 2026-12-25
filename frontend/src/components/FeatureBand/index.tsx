import Image from "next/image";
import type { ReactNode } from "react";

import { Container } from "@/components/Container";

type Props = {
  imageUrl: string | null;
  children: ReactNode;
};

// Tmavá sekce přes celou šířku se ztmavenou fotkou vpravo a žebrováním plechu vlevo („Proč my“).
export function FeatureBand({ imageUrl, children }: Props) {
  return (
    <section className="corrugated relative isolate overflow-hidden bg-ink py-24 md:py-32">
      {imageUrl && (
        <>
          <Image src={imageUrl} alt="" fill sizes="100vw" className="-z-20 object-cover opacity-70" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-ink via-ink/85 to-ink/30" />
        </>
      )}
      <span aria-hidden="true" className="absolute top-0 right-0 h-2 w-[clamp(6rem,28vw,22rem)] bg-brand-500" />
      <Container>{children}</Container>
    </section>
  );
}
