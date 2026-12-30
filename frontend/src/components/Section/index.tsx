import type { ReactNode } from "react";

import { Container } from "@/components/Container";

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
  children: ReactNode;
};

export function Section({ background, id, children }: Props) {
  const color = background ?? "white";
  return (
    <section id={id} data-background={color} className={`section-stack py-20 md:py-28 ${BACKGROUNDS[color]}`}>
      <Container>{children}</Container>
    </section>
  );
}

/** Barva textu nadpisů podle pozadí sekce. */
export function toneOf(background: SectionBackground | null | undefined): "light" | "dark" {
  return background === "dark" ? "dark" : "light";
}
