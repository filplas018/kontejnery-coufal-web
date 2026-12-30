// @vitest-environment jsdom
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { PriceList } from "./index";

describe("PriceList", () => {
  it("každá skupina má nadpis a svoje ceny, upřesnění jen u položek, které ho mají", () => {
    render(
      <PriceList
        groups={[
          { title: "Kontejner", items: [{ name: "Přistavení", price: "300 Kč", detail: null }] },
          {
            title: "Doprava",
            items: [
              { name: "Nákladní auto", price: "od 35 Kč", detail: "za kilometr" },
              { name: "Stěhování", price: "od 2 000 Kč" },
            ],
          },
        ]}
      />,
    );

    const rows = screen.getAllByRole("heading", { level: 3 }).map((heading) => {
      const group = within(heading.closest("section")!);
      const texts = (role: string) => group.getAllByRole(role).map((element) => element.textContent?.replaceAll("\u00a0", " "));
      return [heading.textContent, texts("term"), texts("definition")];
    });
    expect(rows).toEqual([
      ["Kontejner", ["Přistavení"], ["300 Kč"]],
      ["Doprava", ["Nákladní auto", "Stěhování"], ["od 35 Kč", "za kilometr", "od 2 000 Kč"]],
    ]);
  });
});
