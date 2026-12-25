import { ButtonLink } from "@/components/ButtonLink";
import { ContainerTruck } from "@/components/ContainerIcons";
import { Container } from "@/components/Container";
import { Wheel } from "@/components/Wheel";

type Props = {
  title?: string | null;
  text?: string | null;
  label?: string | null;
  href?: string | null;
};

// Výzva na konci stránky – červený pruh přes celou šířku. Dole silnice, po které přijede auto
// s kontejnerem, když pruh vjede do obrazovky (truck-on-reveal v globals.css); v rohu kolo.
export function CtaBanner({ title, text, label, href }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-500 text-on-brand">
      <Wheel corner="top-right" tone="brand" />
      <Container className="pt-20 md:pt-24">
        <div data-reveal>
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-3xl">
              {title && <h2 className="display-heading text-3xl md:text-5xl">{title}</h2>}
              {text && <p className="mt-6 text-lg leading-relaxed text-on-brand/85 md:text-xl">{text}</p>}
            </div>
            {label && href && (
              <ButtonLink href={href} variant="dark" arrow className="justify-self-start lg:justify-self-end">
                {label}
              </ButtonLink>
            )}
          </div>
          <div aria-hidden="true" className="relative mt-12 h-16">
            <span className="absolute inset-x-0 bottom-3 border-t-2 border-dashed border-white/40" />
            <ContainerTruck strokeWidth={1.5} className="truck-on-reveal absolute right-0 bottom-0 size-16 text-white" />
          </div>
        </div>
      </Container>
    </section>
  );
}
