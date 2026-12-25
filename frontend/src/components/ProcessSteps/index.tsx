import { revealDelay } from "@/lib/reveal";

type Props = {
  steps: { title: string; text: string }[];
};

// Postup (blok Postup): kroky za sebou spojené linkou, číslo v červeném čtverci.
// Na počítači v jedné řadě (do 4 kroků), na mobilu pod sebou se svislou linkou.
export function ProcessSteps({ steps }: Props) {
  const columns = Math.min(steps.length, 4);
  return (
    <ol
      className={`grid gap-y-10 ${columns === 4 ? "lg:grid-cols-4" : columns === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}
    >
      {steps.map((step, index) => (
        <li key={step.title} data-reveal style={revealDelay(index, columns)} className="relative pl-20 lg:pr-8 lg:pl-0">
          {/* Spojovací linka k dalšímu kroku: na mobilu svislá, na počítači vodorovná */}
          {index < steps.length - 1 && (
            <span
              aria-hidden="true"
              className="absolute top-14 bottom-[-2.5rem] left-7 w-0.5 bg-ink/15 lg:top-7 lg:right-0 lg:bottom-auto lg:left-14 lg:h-0.5 lg:w-auto"
            />
          )}
          <span className="absolute top-0 left-0 inline-flex size-14 items-center justify-center bg-brand-500 font-display text-2xl font-bold text-white tabular-nums lg:relative">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="display-heading mt-0 text-2xl lg:mt-7">{step.title}</h3>
          <p className="mt-3 leading-relaxed text-ink/70">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}
