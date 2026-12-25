import { SkipContainer } from "@/components/ContainerIcons";

type Props = {
  eyebrow?: string | null;
  title?: string | null;
  text?: string | null;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
};

// Nadpis sekce: rozšířený Archivo, nad ním červený kontejner s linkou (značka webu). Nadtitulek je
// nepovinný – web ho používá střídmě, jen kde nadpis sám neřekne, o čem sekce je.
export function SectionHeading({ eyebrow, title, text, tone = "light", align = "left", className = "" }: Props) {
  const dark = tone === "dark";
  const center = align === "center";
  return (
    <div data-reveal className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      {(eyebrow || title) && (
        <div
          className={`flex items-center gap-3 text-sm font-semibold tracking-[0.14em] uppercase ${center ? "justify-center" : ""} ${dark ? "text-brand-400" : "text-brand-700"}`}
        >
          <SkipContainer aria-hidden="true" className="size-7 shrink-0 text-brand-500" strokeWidth={2} />
          <span aria-hidden="true" className="h-0.5 w-8 bg-brand-500" />
          {eyebrow}
        </div>
      )}
      {title && <h2 className={`display-heading mt-5 text-3xl md:text-5xl ${dark ? "text-white" : "text-ink"}`}>{title}</h2>}
      {text && <p className={`mt-6 text-lg leading-relaxed md:text-xl ${dark ? "text-white/75" : "text-ink/70"}`}>{text}</p>}
    </div>
  );
}
