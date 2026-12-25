import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

// Hlavní akce = červená výplň s bílým textem (kontrast viz globals.css); hranaté, písmo Condensed verzálkami
const VARIANTS = {
  primary: "bg-brand-500 text-on-brand hover:bg-brand-600",
  outline: "border-2 border-ink text-ink hover:bg-ink hover:text-white",
  "outline-light": "border-2 border-white/70 text-white hover:border-white hover:bg-white hover:text-ink",
  // Na výplni v barvě webu (pruh Výzva, banner s motivem Barva webu)
  dark: "bg-ink text-white hover:bg-ink-soft",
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
  "group/button inline-flex items-center justify-center gap-3 px-7 py-3.5 font-display text-lg leading-none font-semibold tracking-wide uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500";

export function ButtonLink({ href, children, variant = "primary", arrow = false, className = "", onClick }: Props) {
  return (
    <Link href={href} onClick={onClick} className={`${BUTTON_BASE} ${VARIANTS[variant]} ${className}`}>
      {children}
      {arrow && <ArrowRight aria-hidden="true" className="size-5 transition-transform group-hover/button:translate-x-1" />}
    </Link>
  );
}
