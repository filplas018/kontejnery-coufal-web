type Props = {
  className?: string;
};

// Auto s kontejnerem nakreslené podle skutečného Coufalova Actrosu: žlutá kabina, bílá cedule na dveřích,
// tmavý žebrovaný kontejner na háku. Jede doprava. Pohyb řídí globals.css: truck-wheel = otáčení kol,
// truck-load = náklad, který přibývá. Barvu kabiny jde změnit proměnnou --truck-cab (na žlutém pozadí).
export function Truck({ className = "" }: Props) {
  return (
    <svg aria-hidden="true" viewBox="6 10 300 118" className={className}>
      <path
        className="truck-load fill-[#7a5a43]"
        d="M22 46c10-2 16-12 30-13s18-9 34-9 20 7 32 8 18 10 32 9 16 5 24 5z"
      />
      <path className="fill-[#343b41]" d="M12 48h190v38H16z" />
      <path
        className="fill-ink"
        d="M8 43h198v7H8zM36 50h5v36h-5zM64 50h5v36h-5zM92 50h5v36h-5zM120 50h5v36h-5zM148 50h5v36h-5zM176 50h5v36h-5zM14 84h190v5H14zM10 92h226v8H10z"
      />
      <path className="fill-none stroke-ink" strokeWidth="6" strokeLinejoin="round" d="M218 94V40h-14" />
      <path
        className="fill-(--truck-cab,var(--color-brand))"
        d="M230 24c0-4 2-6 6-6h42c5 0 8 2 10 7l12 33c1 3 2 6 2 9v27h-72z"
      />
      <path className="fill-ink" d="M262 28h15c3 0 5 1 6 4l9 25h-30zM255 18h1.500v70H255zM284 34h5v18h-5z" />
      <path className="fill-[#cfdde4]" d="M265 31h11.500c2 0 3 .8 3.700 2.500L284 44v10h-19z" />
      <path className="fill-white" d="M258 63h28v12h-28z" />
      <path className="fill-ink" d="M261 67.500h22v3.500h-22z" />
      <path className="fill-[#f28c00]" d="M240 12h10v6h-10zM266 12h10v6h-10z" />
      <path className="fill-ink" d="M288 78h16v26h-18l-2-10zM230 88h12a24 24 0 0 1 44 0h4v6h-60z" />
      <path className="fill-white" d="M296 88h7v6h-7z" />
      <Wheel cx={58} />
      <Wheel cx={264} />
    </svg>
  );
}

const LUGS = Array.from({ length: 5 }, (_, index) => {
  const angle = (index * 2 * Math.PI) / 5;
  return { x: Number((6.5 * Math.sin(angle)).toFixed(2)), y: Number((6.5 * Math.cos(angle)).toFixed(2)) };
});

function Wheel({ cx }: { cx: number }) {
  return (
    <g className="truck-wheel">
      <circle cx={cx} cy="108" r="19" className="fill-ink" />
      <circle cx={cx} cy="108" r="10.500" className="fill-[#d5dadd]" />
      <circle cx={cx} cy="108" r="3.200" className="fill-ink" />
      {LUGS.map((lug) => (
        <circle key={`${lug.x}-${lug.y}`} cx={cx + lug.x} cy={108 + lug.y} r="1.400" className="fill-ink" />
      ))}
    </g>
  );
}
