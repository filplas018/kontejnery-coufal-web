import { Plus } from "lucide-react";

import { Markdown } from "@/components/Markdown";

type Props = {
  items: { question: string; answer?: string | null }[];
};

// Akordeon z nativního <details> – funguje bez JavaScriptu a se čtečkami obrazovky. Otázky oddělené
// linkou, plus v červeném čtverci se otočí na křížek.
export function FaqList({ items }: Props) {
  return (
    <div className="border-t-2 border-ink">
      {items.map((faq) => (
        <details key={faq.question} data-reveal className="group border-b border-ink/15">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-semibold text-ink transition-colors hover:text-brand-700 md:text-xl [&::-webkit-details-marker]:hidden">
            {faq.question}
            <span className="inline-flex size-9 shrink-0 items-center justify-center bg-ink text-white transition-colors group-open:bg-brand-500">
              <Plus aria-hidden="true" className="size-5 transition-transform group-open:rotate-45" />
            </span>
          </summary>
          {faq.answer && (
            <div className="max-w-3xl pb-7 text-lg text-ink/75">
              <Markdown content={faq.answer} />
            </div>
          )}
        </details>
      ))}
    </div>
  );
}
