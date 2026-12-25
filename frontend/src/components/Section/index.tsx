import type { ReactNode } from "react";

import { Container } from "@/components/Container";
import { Wheel, type WheelCorner } from "@/components/Wheel";

// Pozadí sekce volitelné v CMS (pole Pozadí u bloků)
const BACKGROUNDS = {
  white: "bg-white text-ink",
  surface: "bg-surface text-ink",
  dark: "bg-ink text-white",
} as const;

export type SectionBackground = keyof typeof BACKGROUNDS;

type Props = {
  background?: SectionBackground | null;
  id?: string;
  /** Užší kontejner pro čtení textu. */
  narrow?: boolean;
  /** Roh s dekorativním kolem (components/Wheel). */
  wheel?: WheelCorner;
  children: ReactNode;
};

// overflow-clip, ne overflow-hidden: hidden dělá ze sekce scroll kontejner a animace podle scrollu
// uvnitř (auto v Postupu) by sledovala ji místo stránky
export function Section({ background, id, narrow = false, wheel, children }: Props) {
  return (
    <section id={id} className={`relative isolate overflow-clip py-20 md:py-28 ${BACKGROUNDS[background ?? "white"]}`}>
      {wheel && <Wheel corner={wheel} tone={background === "dark" ? "dark" : "light"} />}
      <Container className={narrow ? "max-w-4xl" : ""}>{children}</Container>
    </section>
  );
}

/** Barva textu nadpisů podle pozadí sekce. */
export function toneOf(background: SectionBackground | null | undefined): "light" | "dark" {
  return background === "dark" ? "dark" : "light";
}
