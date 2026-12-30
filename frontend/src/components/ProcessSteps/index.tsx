import type { CSSProperties } from "react";

import { Truck } from "@/components/Truck";
import { revealDelay } from "@/lib/reveal";
import { tidyText } from "@/lib/typography";

type Props = {
  steps: { title: string; text: string }[];
};

// Postup (blok Postup): nahoře silnice, po které jede auto podle toho, jak čtenář scrolluje
// (data-scroll-track, truck-along v globals.css), pod ní kroky ve stejných sloupcích. Číslo kroku zežloutne,
// když k němu auto dojede. Na mobilu jsou kroky pod sebou.
export function ProcessSteps({ steps }: Props) {
  const columns = Math.min(steps.length, 4);
  return (
    <div data-scroll-track style={{ "--steps": steps.length } as CSSProperties}>
      <div
        aria-hidden="true"
        className="pointer-events-none relative h-28 [--truck-turns:3] [--truck-width:11rem] md:h-36 md:[--truck-turns:9] md:[--truck-width:16rem]"
      >
        <Truck className="truck-along absolute bottom-[5px] w-(--truck-width)" />
        <span className="absolute inset-x-0 bottom-0 h-[5px] bg-ink" />
      </div>
      <ol
        className={`mt-10 grid gap-x-8 gap-y-10 ${columns === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : columns === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}
      >
        {steps.map((step, index) => (
          <li
            key={step.title}
            data-reveal
            style={revealDelay(index, columns)}
            className="grid grid-cols-[3.5rem_1fr] items-start gap-x-5 lg:block"
          >
            <span
              style={{ "--step": index } as CSSProperties}
              className="step-marker display-heading inline-flex size-14 items-center justify-center text-4xl"
            >
              {index + 1}
            </span>
            <div className="lg:mt-6">
              <h3 className="display-heading text-3xl md:text-4xl">{step.title}</h3>
              <p className="mt-3 text-lg leading-relaxed text-ink/75">{tidyText(step.text)}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
