import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

// Hlavní akce = žlutá výplň s černým textem; na žluté ploše (Výzva, banner) ji zastupuje černá (dark).
const VARIANTS = {
  primary: "bg-brand text-on-brand outline-ink hover:bg-ink hover:text-brand",
  // Na tmavém pozadí by tlačítko při najetí v ink zmizelo
  "primary-on-dark": "bg-brand text-on-brand outline-white hover:bg-white",
  dark: "bg-ink text-white outline-ink hover:bg-white hover:text-ink",
  outline: "border-2 border-ink text-ink outline-ink hover:bg-ink hover:text-white",
  "outline-light": "border-2 border-white text-white outline-white hover:bg-white hover:text-ink",
} as const;

type Props = {
  href: string;
  children: ReactNode;
  variant?: keyof typeof VARIANTS;
  arrow?: boolean;
  className?: string;
  onClick?: () => void;
};

export const BUTTON_BASE =
  "group/button inline-flex min-h-14 items-center justify-center gap-3 px-7 py-3 text-lg leading-tight font-bold transition-colors focus-visible:outline-3 focus-visible:outline-offset-3";

export function ButtonLink({ href, children, variant = "primary", arrow = false, className = "", onClick }: Props) {
  return (
    <Link href={href} onClick={onClick} className={`${BUTTON_BASE} ${VARIANTS[variant]} ${className}`}>
      {children}
      {arrow && <ArrowRight aria-hidden="true" className="size-5 transition-transform group-hover/button:translate-x-1" />}
    </Link>
  );
}
