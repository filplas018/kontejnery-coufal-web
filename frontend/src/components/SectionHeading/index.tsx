type Props = {
  eyebrow?: string | null;
  title?: string | null;
  text?: string | null;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
};

// Nadpis sekce: verzálky Barlow Condensed, nad ním červená linka. Nadtitulek je nepovinný – web ho
// používá střídmě, jen kde nadpis sám neřekne, o čem sekce je.
export function SectionHeading({ eyebrow, title, text, tone = "light", align = "left", className = "" }: Props) {
  const dark = tone === "dark";
  const center = align === "center";
  return (
    <div data-reveal className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      {eyebrow ? (
        <p
          className={`flex items-center gap-3 font-display text-base font-semibold tracking-[0.16em] uppercase ${center ? "justify-center" : ""} ${dark ? "text-brand-400" : "text-brand-700"}`}
        >
          <span aria-hidden="true" className="h-[3px] w-8 bg-brand-500" />
          {eyebrow}
        </p>
      ) : (
        title && <span aria-hidden="true" className={`block h-1.5 w-12 bg-brand-500 ${center ? "mx-auto" : ""}`} />
      )}
      {title && (
        <h2 className={`display-heading mt-5 text-4xl md:text-6xl ${dark ? "text-white" : "text-ink"}`}>{title}</h2>
      )}
      {text && <p className={`mt-6 text-lg leading-relaxed md:text-xl ${dark ? "text-white/75" : "text-ink/70"}`}>{text}</p>}
    </div>
  );
}
