// Dekorativní výřez kola (pneumatika, ráfek, šrouby) v rohu sekce; při scrollu stránky se pomalu otáčí
// (wheel-roll v globals.css, bez „omezit pohyb“). Sekce ho musí mít v `relative isolate overflow-hidden`:
// kolo leží za obsahem, ale nad pozadím sekce.
export type WheelCorner = "top-left" | "top-right" | "bottom-left" | "bottom-right";
export type WheelTone = "light" | "dark" | "brand";

// Z kola je vidět zhruba polovina – přesah 45 % průměru do strany i nahoru / dolů
const CORNERS: Record<WheelCorner, string> = {
  "top-left": "-top-40 -left-40 md:-top-56 md:-left-56",
  "top-right": "-top-40 -right-40 md:-top-56 md:-right-56",
  "bottom-left": "-bottom-40 -left-40 md:-bottom-56 md:-left-56",
  "bottom-right": "-bottom-40 -right-40 md:-bottom-56 md:-right-56",
};

// Nízká sytost – stopa tvaru, ne další prvek, který soupeří s obsahem
const TONES: Record<WheelTone, string> = {
  light: "text-brand-500/[0.09]",
  dark: "text-brand-500/[0.14]",
  brand: "text-white/[0.12]",
};

const LUGS = Array.from({ length: 6 }, (_, index) => {
  const angle = (index * Math.PI) / 3;
  return { cx: 100 + 34 * Math.cos(angle), cy: 100 + 34 * Math.sin(angle) };
});

export function Wheel({ corner, tone }: { corner: WheelCorner; tone: WheelTone }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 200"
      fill="none"
      stroke="currentColor"
      className={`wheel-roll pointer-events-none absolute -z-10 size-80 md:size-[28rem] ${CORNERS[corner]} ${TONES[tone]}`}
    >
      {/* Vzorek pneumatiky – díky němu je otáčení vidět */}
      <circle cx="100" cy="100" r="96" strokeWidth="6" strokeDasharray="9 7" />
      <circle cx="100" cy="100" r="80" strokeWidth="22" />
      <circle cx="100" cy="100" r="56" strokeWidth="5" />
      <circle cx="100" cy="100" r="16" strokeWidth="5" />
      {LUGS.map((lug) => (
        <circle key={`${lug.cx}-${lug.cy}`} cx={lug.cx} cy={lug.cy} r="5" fill="currentColor" stroke="none" />
      ))}
    </svg>
  );
}
