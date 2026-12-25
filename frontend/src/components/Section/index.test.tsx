// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Section, toneOf } from "./index";

describe("Section", () => {
  it("vykreslí obsah v sekci s kotvou pro odkazy", () => {
    const { container } = render(
      <Section id="formular" background="dark" narrow>
        <p>Obsah sekce</p>
      </Section>,
    );

    const section = container.querySelector("section");
    expect(section).toHaveAttribute("id", "formular");
    expect(section).toContainElement(screen.getByText("Obsah sekce"));
  });

  it("bez pozadí z CMS (null) se vykreslí bez kotvy", () => {
    const { container } = render(
      <Section background={null}>
        <p>Obsah sekce</p>
      </Section>,
    );

    expect(container.querySelector("section")).not.toHaveAttribute("id");
    expect(screen.getByText("Obsah sekce")).toBeInTheDocument();
    expect(container.querySelector("svg")).toBeNull();
  });

  it.each([
    ["dark", "text-brand-500/[0.14]"],
    ["surface", "text-brand-500/[0.09]"],
  ] as const)("kolo v rohu má na pozadí %s barvu %s a je skryté čtečkám", (background, toneClass) => {
    const { container } = render(
      <Section background={background} wheel="top-right">
        <p>Obsah sekce</p>
      </Section>,
    );

    const wheel = container.querySelector("svg");
    expect(wheel).toHaveAttribute("aria-hidden", "true");
    expect(wheel).toHaveClass(toneClass, "-right-40");
  });
});

describe("toneOf", () => {
  it.each([
    ["dark", "dark"],
    ["white", "light"],
    ["surface", "light"],
    [null, "light"],
    [undefined, "light"],
  ] as const)("pozadí %s → nadpisy %s", (background, tone) => {
    expect(toneOf(background)).toBe(tone);
  });
});
