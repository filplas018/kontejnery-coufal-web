import type { ReactNode } from "react";

import { tidyText } from "@/lib/typography";

// Barva textu pod nadpisem podle pozadí sekce
const MUTED = { light: "text-ink/75", dark: "text-white/75", brand: "text-on-brand" } as const;

type Props = {
  eyebrow?: string | null;
  title?: string | null;
  text?: string | null;
  tone?: keyof typeof MUTED;
  /** Text a tlačítko pod nadpisem místo vedle něj – v užším sloupci (vedle fotky, seznamu nebo textu). */
  stacked?: boolean;
  /** Tlačítko pod textem. */
  children?: ReactNode;
};

// Nadpis sekce: nadpis vlevo, vysvětlení a tlačítko vpravo na stejné svislici jako pravý sloupec
// ostatních bloků (sloupce 8–12). Nadtitulek z CMS je jen drobný text, ne ozdoba.
export function SectionHeading({ eyebrow, title, text, tone = "light", stacked = false, children }: Props) {
  const muted = MUTED[tone];
  const aside = Boolean(text || children);
  return (
    <div data-reveal className={stacked ? "grid gap-6" : "grid gap-x-8 gap-y-6 lg:grid-cols-12"}>
      <div className={stacked ? "" : aside ? "lg:col-span-7" : "lg:col-span-9"}>
        {eyebrow && <p className={`mb-3 font-semibold ${muted}`}>{eyebrow}</p>}
        {title && <h2 className="display-heading text-section">{tidyText(title)}</h2>}
      </div>
      {aside && (
        <div className={`grid justify-items-start gap-8 ${stacked ? "" : "lg:col-span-5 lg:pt-1.5"}`}>
          {text && <p className={`max-w-[34rem] text-lg leading-relaxed ${muted}`}>{tidyText(text)}</p>}
          {children}
        </div>
      )}
    </div>
  );
}
