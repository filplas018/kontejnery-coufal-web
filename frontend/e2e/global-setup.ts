import { request } from "@playwright/test";

import { adminToken, BASE_URL, CMS_URL } from "./env";

const REVALIDATION_TIMEOUT_MS = 30_000;

// Založí publikovaný článek přes Directus API a ověří, že ho Flow „Revalidace frontendu“ dostane na web.
// Web nemá stránku s výpisem článků (/blog), revalidaci proto ověřuje detail článku: ještě neexistující
// článek je v datové cache Next.js jako prázdný výsledek (404), po založení musí být na webu.
// Vrácená funkce je teardown – článek zase smaže.
export default async function globalSetup(): Promise<() => Promise<void>> {
  const cms = await request.newContext({
    baseURL: CMS_URL,
    ignoreHTTPSErrors: true,
    extraHTTPHeaders: { Authorization: `Bearer ${adminToken()}` },
  });
  const frontend = await request.newContext({ baseURL: BASE_URL, ignoreHTTPSErrors: true });

  const runId = Date.now().toString(36);
  const slug = `e2e-clanek-${runId}`;
  const title = `E2E článek ${runId}`;

  // Prázdný výsledek se nejdřív dostane do datové cache Next.js – bez revalidace by článek dál chyběl
  const warmup = await frontend.get(`/blog/${slug}`);
  if (warmup.status() !== 404) {
    throw new Error(`/blog/${slug} vrátil před založením článku HTTP ${warmup.status()} – běží frontend a Directus?`);
  }

  const created = await cms.post("/items/articles", {
    data: {
      status: "published",
      title,
      slug,
      perex: "Článek vytvořený E2E testy.",
      content: "## Podnadpis z Markdownu\n\nText s **tučným** písmem.\n\n<script>window.__xss = true</script>",
      published_at: new Date().toISOString(),
    },
  });
  if (!created.ok()) {
    throw new Error(`Directus odmítl vytvořit článek: HTTP ${created.status()} ${await created.text()}`);
  }
  const { data } = (await created.json()) as { data: { id: number } };

  process.env.E2E_ARTICLE_SLUG = slug;
  process.env.E2E_ARTICLE_TITLE = title;

  const deadline = Date.now() + REVALIDATION_TIMEOUT_MS;
  while (!(await frontend.get(`/blog/${slug}`)).ok()) {
    if (Date.now() > deadline) {
      throw new Error(`Článek /blog/${slug} se na webu neobjevil – nefunguje revalidace z Directus Flow?`);
    }
    await new Promise((resolve) => setTimeout(resolve, 1_000));
  }
  await frontend.dispose();

  return async () => {
    await cms.delete(`/items/articles/${data.id}`);
    await cms.dispose();
  };
}
