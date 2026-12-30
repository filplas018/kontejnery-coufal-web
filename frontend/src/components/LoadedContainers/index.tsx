import Image from "next/image";

import type { ImageTile } from "@/components/ImageTiles";
import { revealDelay } from "@/lib/reveal";
import { tidyText } from "@/lib/typography";

type Props = {
  tiles: ImageTile[];
};

// Obrysy nákladu nad hranou kontejneru (clip-path v % fotky): kusy zdiva, hromada zeminy, větve, nábytek.
// Střídají se podle pořadí dlaždice.
const HEAPS = [
  "0 100%, 0% 81%, 5.045% 77.4%, 9.123% 56.2%, 16% 48.9%, 19.64% 36.6%, 25.87% 25.9%, 31.14% 19.6%, 34.7% 18.3%, 40.78% 19.4%, 44.22% 11.7%, 49.88% 14.8%, 53.5% 15.7%, 57.25% 14.1%, 62.85% 18.8%, 70.71% 21%, 74.64% 25.7%, 79.12% 33.8%, 85.86% 50.9%, 94.39% 70.1%, 100% 80.1%, 100% 100%",
  "0 100%, 0% 78.2%, 1.672% 75.5%, 3.511% 74.6%, 5.424% 68.8%, 7.543% 66.9%, 9.379% 64.4%, 11.47% 61.1%, 12.31% 57.8%, 13.76% 55.5%, 15.88% 52.8%, 17.59% 50.9%, 19.65% 45.7%, 20.61% 46.3%, 22.07% 44.3%, 23.21% 42.8%, 24.78% 37.9%, 26.38% 38.4%, 27.2% 34.5%, 28.3% 33.7%, 29.49% 32.9%, 31.57% 31%, 33.45% 26.5%, 34.47% 26.9%, 36.39% 23.1%, 37.38% 21%, 39.04% 18.7%, 40.02% 17%, 40.82% 17.8%, 42.84% 20.8%, 43.94% 24%, 45.04% 26.5%, 47.21% 26.8%, 49.24% 29.3%, 50.44% 34%, 52.59% 35.6%, 54.14% 37.5%, 55.89% 39.5%, 56.98% 42.2%, 59.1% 46.1%, 60.86% 47.6%, 63.02% 50.7%, 65.07% 49.1%, 66.28% 50.2%, 67.59% 45.6%, 68.62% 45.7%, 69.63% 45.5%, 70.52% 42%, 71.74% 42.3%, 73.38% 41.9%, 74.19% 41.9%, 75.94% 44.7%, 77.21% 44.2%, 78.45% 46.9%, 80.39% 48.7%, 81.86% 52.9%, 83.11% 52.9%, 84.58% 55.4%, 86.37% 59.7%, 87.25% 60.5%, 89.41% 64%, 90.24% 63.6%, 92.09% 66.5%, 94.08% 70.3%, 94.9% 70.8%, 96.8% 73.2%, 98.12% 75.7%, 99.73% 77.6%, 100% 78.8%, 100% 100%",
  "0 100%, 0% 85.1%, 2.037% 71.4%, 3.743% 80.8%, 6.18% 63.8%, 8.015% 67.7%, 9.629% 45.5%, 12.08% 58.5%, 15.82% 36.2%, 19.27% 48.9%, 22.63% 34%, 24.63% 42.7%, 27.42% 38.4%, 29.56% 38.3%, 31.44% 19%, 33.15% 34.3%, 35.14% 15.1%, 38.9% 31.2%, 42.42% 9.77%, 45.89% 27.2%, 49.33% 19.2%, 51.27% 32.2%, 53.49% 23.7%, 56.5% 29.6%, 59.78% 17.2%, 63.36% 30.2%, 67.01% 16%, 68.68% 41.1%, 71.64% 18.8%, 74.76% 39.4%, 77.48% 21.5%, 79.37% 51%, 82% 29%, 83.67% 55.9%, 87.45% 55.1%, 91.07% 65.9%, 93.88% 69.1%, 96.08% 80%, 99.8% 76.1%, 100% 78.1%, 100% 100%",
  "0 100%, 0% 84.3%, 9.099% 83.9%, 9.099% 56.7%, 19.78% 59.2%, 19.78% 35.2%, 30.53% 37.1%, 30.53% 19.6%, 36.76% 20.7%, 36.76% 14.6%, 41.86% 14%, 41.86% 15.4%, 50.09% 12.5%, 50.09% 20.8%, 57.46% 23.3%, 57.46% 11.3%, 69.46% 8.83%, 69.46% 25.9%, 80.42% 28.6%, 80.42% 47.1%, 90.62% 46.6%, 90.62% 55.5%, 100% 54.4%, 100% 76.9%, 100% 100%",
];

// Fotodlaždice jako naložené kontejnery: fotka odpadu je náklad, který vykukuje přes hranu, a název je
// napsaný na boku kontejneru. Při scrollu se náklad zvedne zevnitř (load-on-reveal v globals.css).
export function LoadedContainers({ tiles }: Props) {
  return (
    <ul className={`grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-8 ${tiles.length % 4 === 0 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {tiles.map((tile, index) => (
        <li key={tile.id} data-reveal style={revealDelay(index, 4)}>
          <div className="@container relative aspect-[300/232]">
            <div className="absolute top-[1%] left-[8%] h-[48.500%] w-[84%] overflow-hidden">
              {tile.image && (
                <div className="load-on-reveal absolute inset-0" style={{ clipPath: `polygon(${HEAPS[index % HEAPS.length]})` }}>
                  <Image src={tile.image} alt="" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
                </div>
              )}
            </div>
            <svg aria-hidden="true" viewBox="0 0 300 232" className="absolute inset-0 size-full">
              <path className="fill-brand" d="M14 124h272v94H14zM28 218h30v6a8 8 0 0 1-8 8H36a8 8 0 0 1-8-8zM242 218h30v6a8 8 0 0 1-8 8h-14a8 8 0 0 1-8-8z" />
              <path className="fill-brand-dark" d="M14 124h272v5H14zM30 129h5v89h-5zM265 129h5v89h-5z" />
              <path className="fill-brand" d="M8 110h284v14H8zM0 138h14v8H8v26h6v8H0z" />
            </svg>
            <h3 className="display-heading absolute inset-x-[13%] top-[55.500%] bottom-[6%] flex items-center justify-center text-center text-[11.500cqw] text-on-brand">
              {tidyText(tile.title)}
            </h3>
          </div>
          {tile.text && <p className="mt-5 leading-relaxed text-current/80 sm:text-lg">{tidyText(tile.text)}</p>}
        </li>
      ))}
    </ul>
  );
}
