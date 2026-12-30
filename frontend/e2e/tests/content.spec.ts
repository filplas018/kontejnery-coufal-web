import { expect, test } from "@playwright/test";

import { BASE_URL, dismissCookieBanner, jsonLd, seededArticle } from "../env";

// Obsah pochází z výchozího seedu CMS (cms/seed/content.mjs), který scripts/e2e.sh nahraje do čistého Directusu.

test.describe("obsah z Directusu", () => {
  test("úvodní stránka: hero s videem, karty služeb, fotodlaždice a SEO metadata", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    // Video na pozadí z bloku Úvodní fotka (Chromium v testech nemá „omezit pohyb“ ani úsporu dat)
    await expect(page.locator("video")).toHaveAttribute("src", /\/assets\//);
    await expect(page.getByRole("link", { name: /Pronájem kontejnerů/ }).first()).toHaveAttribute("href", "/sluzby/kontejnery");
    await expect(page.getByRole("heading", { level: 3, name: "Stavební suť" })).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", BASE_URL);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
      "content",
      "Kontejnery, odvoz odpadu a zemní práce – Včelákov a okolí | Kontejnery Coufal",
    );
    // Výchozí obrázek pro sdílení z Nastavení webu
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /\/assets\//);
    // Strukturovaná data o firmě z Nastavení webu a první provozovny
    const [business] = await jsonLd(page);
    expect(business).toMatchObject({
      "@type": "HomeAndConstructionBusiness",
      "@id": `${BASE_URL}/#firma`,
      name: "Kontejnery Coufal",
      telephone: "+420 732 704 984",
      address: { streetAddress: "Včelákov 131", postalCode: "539 57", addressLocality: "Včelákov" },
      identifier: { propertyID: "IČO", value: "21433887" },
    });
    // Neplátce DPH – v povinných údajích není DIČ
    expect(business).not.toHaveProperty("vatID");
  });

  test("hlavička: logo z CMS, telefon a odkaz na aktuální stránku", async ({ page }) => {
    await page.goto("/kontakt");

    await expect(page.getByRole("banner").getByRole("img", { name: "Kontejnery Coufal" })).toBeVisible();
    await expect(page.getByRole("banner").getByRole("link", { name: "+420 732 704 984" })).toHaveAttribute(
      "href",
      "tel:+420732704984",
    );
    await expect(page.getByRole("navigation", { name: "Hlavní navigace" }).getByRole("link", { name: "Kontakt" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  test("služby: přehled vede na stránku služby s obsahem z Markdownu a seznamem bodů", async ({ page }) => {
    await page.goto("/sluzby");
    await page.getByRole("main").getByRole("link", { name: /Zemní práce/ }).first().click();

    await expect(page).toHaveURL("/sluzby/zemni-prace");
    await expect(page.getByRole("heading", { level: 1, name: "Zemní práce" })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "Ruční výkopy" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Co zahrnuje" })).toBeVisible();

    // Metadata tak, jak je vidí vyhledávač (přímé načtení, ne klientská navigace)
    await page.reload();
    await expect(page).toHaveTitle("Zemní práce | Kontejnery Coufal");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${BASE_URL}/sluzby/zemni-prace`);
    // Služba s firmou jako poskytovatelem (firma je v layoutu)
    expect(await jsonLd(page)).toContainEqual(
      expect.objectContaining({ "@type": "Service", name: "Zemní práce", provider: { "@id": `${BASE_URL}/#firma` } }),
    );
  });

  test("ceník: ceny ve skupinách", async ({ page }) => {
    await page.goto("/cenik");

    const group = (title: string) =>
      page.getByRole("main").locator("section section").filter({ has: page.getByRole("heading", { level: 3, name: title }) });
    await expect(group("Kontejner")).toContainText(/Přistavení.*300\sKč/);
    await expect(group("Kontejner")).toContainText(/Pronájem.*100\sKč.*za každý den/);
    await expect(group("Doprava a stěhování")).toContainText(/Nákladní auto.*od 35\sKč.*za kilometr/);
  });

  test("kontakt: provozovna s otevírací dobou, výzvou s telefonem a fakturační údaje", async ({ page }) => {
    await page.goto("/kontakt");

    await expect(page.getByRole("heading", { level: 3, name: "Provozovna Včelákov" })).toBeVisible();
    await expect(page.getByText("Otevírací doba").first()).toBeVisible();
    await expect(page.getByRole("heading", { level: 3, name: "Potřebujete kontejner?" })).toBeVisible();
    await expect(page.getByRole("main").getByRole("link", { name: /732 704 984/ }).first()).toHaveAttribute(
      "href",
      "tel:+420732704984",
    );
    await expect(page.getByRole("link", { name: "Napsat poptávku" })).toHaveAttribute("href", "/kontakt#formular");
    await expect(page.getByRole("main").getByText("IČO: 21433887")).toBeVisible();
  });

  test("textová stránka z CMS je na vlastní adrese a odkazuje na ni patička", async ({ page }) => {
    await page.goto("/");
    await dismissCookieBanner(page);
    await page.getByRole("contentinfo").getByRole("link", { name: "Ochrana osobních údajů" }).click();

    await expect(page).toHaveURL("/ochrana-osobnich-udaju");
    await expect(page.getByRole("heading", { level: 1, name: "Ochrana osobních údajů" })).toBeVisible();
  });

  // Web stránku Blog nemá (kolekce Články je v administraci skrytá); šablona článku ale funguje dál
  test("detail článku vykreslí Markdown bez raw HTML", async ({ page }) => {
    const { title, slug } = seededArticle();

    await page.goto(`/blog/${slug}`);
    await expect(page.getByRole("heading", { level: 1, name: title })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "Podnadpis z Markdownu" })).toBeVisible();
    await expect(page.locator("strong", { hasText: "tučným" })).toBeVisible();
    expect(await page.evaluate(() => "__xss" in window)).toBe(false);

    // Metadata tak, jak je vidí vyhledávač (přímé načtení, ne klientská navigace)
    await page.reload();
    await expect(page).toHaveTitle(new RegExp(title));
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${BASE_URL}/blog/${slug}`);
    await expect(page.locator('meta[property="og:type"]')).toHaveAttribute("content", "article");
  });

  test("neexistující stránka, služba i článek vrátí 404", async ({ page }) => {
    for (const path of ["/tato-stranka-neexistuje", "/sluzby/neexistuje", "/blog/tento-clanek-neexistuje"]) {
      const response = await page.goto(path);

      expect(response?.status()).toBe(404);
      await expect(page.getByRole("heading", { name: "Stránka nenalezena" })).toBeVisible();
    }
  });

  test("sitemap obsahuje stránky, služby, textové stránky i publikovaný článek", async ({ request }) => {
    const response = await request.get("/sitemap.xml");

    expect(response.status()).toBe(200);
    const body = await response.text();
    for (const path of ["/sluzby", "/cenik", "/kontakt", "/sluzby/kontejnery", "/ochrana-osobnich-udaju"]) {
      expect(body).toContain(`<loc>${BASE_URL}${path}</loc>`);
    }
    expect(body).toContain(`<loc>${BASE_URL}/blog/${seededArticle().slug}</loc>`);
  });
});
