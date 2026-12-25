import { ButtonLink } from "@/components/ButtonLink";
import { Container } from "@/components/Container";

type Props = {
  title?: string | null;
  text?: string | null;
  label?: string | null;
  href?: string | null;
};

// Výzva na konci stránky – červený pruh přes celou šířku; vpravo žebrování plechu jako bok kontejneru.
export function CtaBanner({ title, text, label, href }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-500 text-on-brand">
      <div aria-hidden="true" className="corrugated absolute inset-y-0 right-0 -z-10 hidden w-2/5 bg-brand-600 lg:block" />
      <Container className="py-20 md:py-24">
        <div data-reveal className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-3xl">
            {title && <h2 className="display-heading text-4xl md:text-6xl">{title}</h2>}
            {text && <p className="mt-6 text-lg leading-relaxed text-on-brand/85 md:text-xl">{text}</p>}
          </div>
          {label && href && (
            <ButtonLink href={href} variant="dark" arrow className="justify-self-start lg:justify-self-end">
              {label}
            </ButtonLink>
          )}
        </div>
      </Container>
    </section>
  );
}
