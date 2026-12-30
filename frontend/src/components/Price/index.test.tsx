// @vitest-environment jsdom
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Price } from "./index";

describe("Price", () => {
  it.each([
    ["300 Kč", "300\u00a0Kč", null],
    ["od 1 500 Kč", "od 1\u00a0500\u00a0Kč", "od "],
    ["Od 35 Kč", "od 35\u00a0Kč", "od "],
    ["odhad na místě", "odhad na místě", null],
  ])("%s: částka se nezalomí a „od“ je zvlášť malým písmem", (value, text, prefix) => {
    const { container } = render(<Price value={value} />);

    expect(container.textContent).toBe(text);
    expect(container.querySelector("span > span")?.textContent ?? null).toBe(prefix);
  });
});
