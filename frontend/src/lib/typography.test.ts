import { describe, expect, it } from "vitest";

import { tidyText } from "./typography";

// Pevná mezera je v očekávání vidět jako „~“
const show = (text: string) => tidyText(text).replaceAll("\u00a0", "~");

describe("tidyText", () => {
  it.each([
    ["Z Včelákova jezdíme i dál", "Z~Včelákova jezdíme i~dál"],
    ["Cihly a obklady z bourání", "Cihly a~obklady z~bourání"],
    // Dvě jednopísmenná slova za sebou
    ["přijedeme i s dodávkou", "přijedeme i~s~dodávkou"],
    ["(v ceně)", "(v~ceně)"],
  ])("předložka a spojka drží u dalšího slova: %s", (text, expected) => {
    expect(show(text)).toBe(expected);
  });

  it.each([
    ["od 1 500 Kč", "od 1~500~Kč"],
    ["bagr 2 t nebo 4 t", "bagr 2~t nebo 4~t"],
    ["+420 732 704 984", "+420~732~704~984"],
    // „t“ na začátku slova není jednotka, čtyřmístné číslo není trojice
    ["za 5 týdnů v roce 20 2026", "za 5 týdnů v~roce 20 2026"],
  ])("číslo drží s jednotkou a s další trojicí: %s", (text, expected) => {
    expect(show(text)).toBe(expected);
  });

  it("v Markdownu zachová odrážky, nadpisy a konce řádků", () => {
    expect(show("## V okolí\n\n- zemina a\n- kamení")).toBe("## V~okolí\n\n- zemina a\n- kamení");
  });

  it("dlouhá slova a slova s diakritikou nerozdělí ani nespojí", () => {
    expect(show("odvezeme dřevo, suť")).toBe("odvezeme dřevo, suť");
  });
});
