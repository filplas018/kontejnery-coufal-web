import { revealDelay } from "@/lib/reveal";

type Props = {
  items: { value: string; label: string }[];
};

// Velká čísla v barvě webu nad černou linkou, pod nimi popisek (blok Text s čísly).
export function Stats({ items }: Props) {
  return (
    <dl className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2">
      {items.map((item, index) => (
        <div
          key={`${item.value}-${item.label}`}
          data-reveal
          style={revealDelay(index, 2)}
          className="flex flex-col-reverse border-t-2 border-ink pt-5"
        >
          <dt className="mt-3 max-w-60 leading-relaxed text-ink/70">{item.label}</dt>
          {/* Bez verzálek – jednotky „Kč“ a „t“ musí zůstat, jak jsou */}
          <dd className="font-display text-6xl leading-none font-bold text-brand-500 tabular-nums md:text-7xl">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
