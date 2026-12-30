import type { Metadata } from "next";

import { ButtonLink } from "@/components/ButtonLink";
import { Hero } from "@/components/Hero";

export const metadata: Metadata = {
  title: "Stránka nenalezena",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <Hero title="Stránka nenalezena" text="Stránka, kterou hledáte, neexistuje nebo byla přesunuta." eyebrow="Chyba 404">
      <ButtonLink href="/" variant="primary-on-dark" arrow>
        Zpět na úvod
      </ButtonLink>
    </Hero>
  );
}
