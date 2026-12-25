import { ContainerTruck } from "@/components/ContainerIcons";
import { revealDelay } from "@/lib/reveal";

type Props = {
  steps: { title: string; text: string }[];
};

// Postup (blok Postup): kroky za sebou spojené linkou, číslo v červeném čtverci – na počítači v jedné
// řadě (do 4 kroků), na mobilu pod sebou se svislou linkou. Pod nimi silnice, po které jede auto
// s kontejnerem podle toho, jak čtenář scrolluje (data-scroll-track, truck-along v globals.css).
export function ProcessSteps({ steps }: Props) {
  const columns = Math.min(steps.length, 4);
  return (
    <div>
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
            <span className="display-heading absolute top-0 left-0 inline-flex size-14 items-center justify-center bg-brand-500 text-xl text-white tabular-nums lg:relative">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="display-heading mt-0 text-xl lg:mt-7">{step.title}</h3>
            <p className="mt-3 leading-relaxed text-ink/70">{step.text}</p>
          </li>
        ))}
      </ol>
      <div aria-hidden="true" data-scroll-track className="pointer-events-none relative mt-16 h-14">
        <span className="absolute inset-x-0 bottom-3 border-t-2 border-dashed border-ink/15" />
        <ContainerTruck strokeWidth={1.5} className="truck-along absolute bottom-0 size-14 text-ink" />
      </div>
    </div>
  );
}
