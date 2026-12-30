import type { ReactNode } from "react";

type Props = {
  /** Mřížka uvnitř kontejneru; sloupce si dělí žebra (třída container-ribs na jejich rodiči). */
  children: ReactNode;
};

// Ceny jsou napsané na boku tmavého kontejneru z loga: hrana přesně na šířku obsahu, hák vlevo přečnívá
// do okraje stránky. Na obrazovce dosedne na zem (container-set-down v globals.css).
export function PriceContainer({ children }: Props) {
  return (
    <div data-reveal>
      <div className="container-set-down relative">
        <span
          aria-hidden="true"
          className="absolute top-9 -left-2 h-14 w-4 border-[5px] border-r-0 border-ink md:top-11 md:-left-4 md:h-18 md:w-6 md:border-[7px] md:border-r-0"
        />
        <div aria-hidden="true" className="h-3 bg-ink md:h-4" />
        <div className="mx-1.5 border-t-[3px] border-[#373a3d] bg-ink text-white md:mx-2">{children}</div>
        <div aria-hidden="true" className="flex justify-between px-[7%]">
          <span className="h-3 w-10 rounded-b-md bg-ink md:h-4 md:w-16 md:rounded-b-lg" />
          <span className="h-3 w-10 rounded-b-md bg-ink md:h-4 md:w-16 md:rounded-b-lg" />
        </div>
      </div>
    </div>
  );
}
