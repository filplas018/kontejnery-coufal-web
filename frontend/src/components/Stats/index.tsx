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
          <dd className="display-heading text-5xl text-brand-500 tabular-nums md:text-6xl">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
