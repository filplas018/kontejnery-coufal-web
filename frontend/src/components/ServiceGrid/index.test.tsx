// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { ServiceSummary } from "@/lib/directus/services";

import { ServiceGrid } from "./index";

function services(count: number): ServiceSummary[] {
  return Array.from({ length: count }, (_, index) => ({
    id: index + 1,
    title: `Služba ${index + 1}`,
    slug: `sluzba-${index + 1}`,
    icon: "truck",
    summary: "Popis služby",
    // Druhá služba je bez fotky
    image: index === 1 ? null : `https://cms.example.cz/assets/file-${index + 1}`,
  }));
}

const cells = () => screen.getAllByRole("listitem");

describe("ServiceGrid", () => {
  it("každá karta vede na stránku své služby, fotku má jen služba s fotkou", () => {
    const { container } = render(<ServiceGrid services={services(3)} />);

    expect(screen.getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual([
      "/sluzby/sluzba-1",
      "/sluzby/sluzba-2",
      "/sluzby/sluzba-3",
    ]);
    expect(container.querySelectorAll("img")).toHaveLength(2);
  });

  // Velká karta zabere 2 × 2 pole; s ostatními musí zaplnit celé řady o třech
  it.each([3, 6, 9])("%i služeb: první karta je velká přes dvě řady", (count) => {
    render(<ServiceGrid services={services(count)} />);

    expect(cells().map((cell) => cell.classList.contains("lg:row-span-2"))).toEqual([true, ...Array(count - 1).fill(false)]);
  });

  it.each([1, 2, 4, 5])("%i služeb: všechny karty jsou stejně velké", (count) => {
    render(<ServiceGrid services={services(count)} />);

    expect(cells().some((cell) => cell.classList.contains("lg:row-span-2"))).toBe(false);
  });

  it("bez služeb vykreslí prázdný seznam", () => {
    render(<ServiceGrid services={[]} />);

    expect(screen.queryAllByRole("listitem")).toEqual([]);
  });
});
