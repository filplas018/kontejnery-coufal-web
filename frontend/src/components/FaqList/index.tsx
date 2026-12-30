import { Plus } from "lucide-react";

import { Markdown } from "@/components/Markdown";
import { tidyText } from "@/lib/typography";

type Props = {
  items: { question: string; answer?: string | null }[];
};

// Akordeon z nativního <details> – funguje bez JavaScriptu a se čtečkami obrazovky. Otázky oddělené
// linkou, plus se při otevření otočí na křížek ve žlutém čtverci.
export function FaqList({ items }: Props) {
  return (
    <div className="border-t-[3px] border-ink">
      {items.map((faq) => (
        <details key={faq.question} data-reveal className="group border-b border-ink/20">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-xl leading-snug font-bold decoration-brand decoration-[3px] underline-offset-4 hover:underline focus-visible:outline-3 focus-visible:outline-ink [&::-webkit-details-marker]:hidden">
            {tidyText(faq.question)}
            <span className="inline-flex size-10 shrink-0 items-center justify-center transition-colors group-open:bg-brand">
              <Plus aria-hidden="true" className="size-6 transition-transform group-open:rotate-45" />
            </span>
          </summary>
          {faq.answer && (
            <div className="max-w-[40rem] pb-7 text-lg text-ink/80">
              <Markdown content={faq.answer} />
            </div>
          )}
        </details>
      ))}
    </div>
  );
}
