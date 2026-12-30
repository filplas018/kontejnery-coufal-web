import { tidyText } from "@/lib/typography";

type Props = {
  /** Cena z CMS, např. „300 Kč“ nebo „od 1 500 Kč“. */
  value: string;
};

// Cena písmem nadpisů; „od“ je malé, aby se ceny pod sebou i vedle sebe četly podle částky.
export function Price({ value }: Props) {
  const amount = value.replace(/^od\s+/i, "");
  return (
    <span className="whitespace-nowrap">
      {amount !== value && <span className="mr-0.5 font-sans text-lg font-semibold text-white/75">od </span>}
      {tidyText(amount)}
    </span>
  );
}
