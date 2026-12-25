import { Check } from "lucide-react";

import { revealDelay } from "@/lib/reveal";

type Props = {
  items: string[];
  tone?: "light" | "dark";
};

// Odrážky s fajfkou v červeném čtverci (výhody, co služba zahrnuje).
export function BulletList({ items, tone = "light" }: Props) {
  return (
    <ul className="grid gap-4">
      {items.map((item, index) => (
        <li
          key={item}
          data-reveal
          style={revealDelay(index, items.length)}
          className={`flex items-start gap-4 text-lg font-medium ${tone === "dark" ? "text-white" : "text-ink"}`}
        >
          <span aria-hidden="true" className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center bg-brand-500 text-white">
            <Check className="size-4" strokeWidth={3} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}
