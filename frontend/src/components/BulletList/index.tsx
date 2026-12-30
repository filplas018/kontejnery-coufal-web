import { Check } from "lucide-react";

import { revealDelay } from "@/lib/reveal";
import { tidyText } from "@/lib/typography";

type Props = {
  items: string[];
};

// Odrážky s fajfkou ve žlutém čtverci, oddělené linkou (výhody, co služba zahrnuje). Barvu textu a linek
// dědí z okolí, takže fungují na světlém i tmavém pozadí.
export function BulletList({ items }: Props) {
  return (
    <ul className="border-t border-current/20">
      {items.map((item, index) => (
        <li
          key={item}
          data-reveal
          style={revealDelay(index, items.length)}
          className="flex items-start gap-4 border-b border-current/20 py-4 text-lg leading-snug font-semibold"
        >
          <span aria-hidden="true" className="inline-flex size-6 shrink-0 items-center justify-center bg-brand text-on-brand">
            <Check className="size-4" strokeWidth={3.5} />
          </span>
          {tidyText(item)}
        </li>
      ))}
    </ul>
  );
}
