import Image from "next/image";
import type { ReactNode } from "react";

type Props = {
  imageUrl: string | null;
  children: ReactNode;
};

// Tmavý pruh s výhodami: zrcadlově k hero – fotka vlevo až do kraje okna, text v pravých pěti sloupcích
// (split-grid-reverse v globals.css). Na mobilu fotka nad textem.
export function FeatureBand({ imageUrl, children }: Props) {
  return (
    <section className="@container bg-ink text-white">
      <div className="grid lg:min-h-[40rem] lg:split-grid-reverse">
        <div className="relative min-h-72 bg-ink-soft sm:min-h-96">
          {imageUrl && <Image src={imageUrl} alt="" fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />}
        </div>
        <div className="flex flex-col justify-center px-5 py-16 sm:px-8 lg:py-20 lg:pr-(--edge) lg:pl-8">{children}</div>
      </div>
    </section>
  );
}
