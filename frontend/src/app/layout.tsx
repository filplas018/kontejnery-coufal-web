import "./globals.css";

import localFont from "next/font/local";

import { ScrollEffects } from "@/components/ScrollEffects";
import { SentryInit } from "@/components/SentryInit";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { StructuredData } from "@/components/StructuredData";
import { CookieConsent } from "@/features/cookie-consent";
import { PromoBanner } from "@/features/promo-banner";
import { getLocations } from "@/lib/directus/collections";
import { getMenus } from "@/lib/directus/menu";
import { getActivePromoBanner } from "@/lib/directus/promo-banner";
import { getServices } from "@/lib/directus/services";
import { getSiteSettings } from "@/lib/directus/settings";
import { getRuntimeEnv } from "@/lib/runtime-env";
import { buildBusiness } from "@/lib/structured-data";

// Barlow (text) a Barlow Condensed (nadpisy, tlačítka, čísla) – OFL, soubory v app/fonts (latinka
// s českou diakritikou). Next.js je servíruje z vlastní domény; proměnné čte @theme v globals.css.
const barlow = localFont({
  src: [
    { path: "./fonts/Barlow-Regular.woff2", weight: "400" },
    { path: "./fonts/Barlow-Medium.woff2", weight: "500" },
    { path: "./fonts/Barlow-SemiBold.woff2", weight: "600" },
    { path: "./fonts/Barlow-Bold.woff2", weight: "700" },
  ],
  variable: "--font-barlow",
  display: "swap",
});
const barlowCondensed = localFont({
  src: [
    { path: "./fonts/BarlowCondensed-SemiBold.woff2", weight: "600" },
    { path: "./fonts/BarlowCondensed-Bold.woff2", weight: "700" },
  ],
  variable: "--font-barlow-condensed",
  display: "swap",
});

// Animace při scrollu skrývají prvky jen s JavaScriptem a bez „omezit pohyb“ – třídu je nutné nastavit
// před prvním vykreslením, jinak by obsah nejdřív blikl. Pojistka: když se sledování do 3 s nespustí
// (chyba v JS), třída zmizí a všechno je vidět.
const REVEAL_BOOTSTRAP = `(function(){var h=document.documentElement;if(!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion: reduce)").matches)return;h.classList.add("reveal-ready");setTimeout(function(){if(!h.hasAttribute("data-reveal-active"))h.classList.remove("reveal-ready")},3000)})()`;

export default async function RootLayout({ children }: LayoutProps<"/">) {
  // Runtime proměnné (DSN, GTM) se klientským komponentám předávají jako props – žádné NEXT_PUBLIC_*.
  const [env, settings, services, locations, menus, promoBanner] = await Promise.all([
    getRuntimeEnv(),
    getSiteSettings(),
    getServices(),
    getLocations(),
    getMenus(),
    getActivePromoBanner(new Date()),
  ]);

  return (
    // suppressHydrationWarning: skript níže přidá <html> třídu reveal-ready ještě před hydratací
    <html lang="cs" suppressHydrationWarning className={`${barlow.variable} ${barlowCondensed.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: REVEAL_BOOTSTRAP }} />
        {/* Firma pro vyhledávače: sídlo = první provozovna, jako kontakty v hlavičce */}
        <StructuredData
          data={buildBusiness({
            siteUrl: env.SITE_URL,
            name: settings.site_name,
            description: settings.seo_description,
            logo: settings.logo,
            image: settings.og_image,
            legalText: settings.legal_text,
            location: locations[0],
            services,
          })}
        />
      </head>
      <body className="flex min-h-screen flex-col">
        <SentryInit dsn={env.SENTRY_DSN} environment={env.SITE_ENV} />
        <SiteHeader
          siteName={settings.site_name}
          logoUrl={settings.logo}
          logoInvertedUrl={settings.logo_inverted}
          links={menus.header}
          ctaLabel={settings.header_cta_label ?? null}
          ctaUrl={settings.header_cta_url ?? null}
          // Telefon v mobilním menu: první provozovna (pořadí v Obsah → Provozovny)
          phone={locations[0]?.phone ?? null}
        />
        <main className="flex-1">{children}</main>
        <SiteFooter
          settings={settings}
          services={services}
          locations={locations}
          links={menus.footer}
          year={new Date().getFullYear()}
          cookieSettings={Boolean(env.GTM_ID)}
        />
        {/* Bez GTM web nic, co vyžaduje souhlas (§ 89 odst. 3 ZEK), nespouští – lišta by byla jen na ozdobu */}
        {env.GTM_ID && <CookieConsent gtmId={env.GTM_ID} privacyPage={settings.privacy_page} />}
        {/* key: jiný banner (konec termínu, nová kampaň) = nový stav zavření a odpočtu */}
        {promoBanner && (
          <PromoBanner key={promoBanner.id} banner={promoBanner} waitForConsent={Boolean(env.GTM_ID)} />
        )}
        <ScrollEffects />
      </body>
    </html>
  );
}
