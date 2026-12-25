import type { Metadata } from "next";

import { ButtonLink } from "@/components/ButtonLink";
import { Container } from "@/components/Container";
import { Hero } from "@/components/Hero";
import { getSiteSettings } from "@/lib/directus/settings";

export const metadata: Metadata = {
  title: "Stránka nenalezena",
  robots: { index: false, follow: true },
};

// Fotka pro sdílení z Nastavení webu – ani chybová stránka nezačíná prázdným pruhem
export default async function NotFound() {
  const settings = await getSiteSettings();
  return (
    <>
      <Hero
        title="Stránka nenalezena"
        text="Stránka, kterou hledáte, neexistuje nebo byla přesunuta."
        imageUrl={settings.og_image}
        size="compact"
        eyebrow="404"
      />
      <Container className="py-20">
        <ButtonLink href="/" arrow>
          Zpět na úvod
        </ButtonLink>
      </Container>
    </>
  );
}
