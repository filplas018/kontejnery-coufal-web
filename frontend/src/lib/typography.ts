const NBSP = "\u00a0";

/**
 * Česká sazba textů z CMS: jednopísmenná předložka nebo spojka nezůstane na konci řádku a číslo se neodtrhne
 * od jednotky ani od své další trojice („1 500 Kč“). Funguje i na Markdown – mění jen mezery uvnitř řádku.
 */
export function tidyText(text: string): string {
  return text
    .replace(/(?<=^|[\s(„–])([ksvzouia]) +(?=\S)/gim, `$1${NBSP}`)
    .replace(/(?<=\d) +(?=\d{3}(?!\d)|(?:Kč|t|km|m³|%)(?![\p{L}\d]))/gu, NBSP);
}
