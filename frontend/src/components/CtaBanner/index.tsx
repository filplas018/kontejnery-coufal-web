import { ButtonLink } from "@/components/ButtonLink";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { Truck } from "@/components/Truck";
import { phoneHref } from "@/lib/contact";

type Props = {
  title?: string | null;
  text?: string | null;
  label?: string | null;
  href?: string | null;
  /** Telefon první provozovny – většina lidí si kontejner objedná po telefonu. */
  phone?: string | null;
};

// Výzva na konci stránky: žlutý pruh s telefonem přes půl šířky. Vedle něj přijede auto s kontejnerem, když
// pruh vjede do obrazovky (truck-on-reveal v globals.css) – jede po horní hraně tmavé patičky.
export function CtaBanner({ title, text, label, href, phone }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-brand text-on-brand">
      <Container className="pt-20 md:pt-24">
        <SectionHeading title={title} text={text} tone="brand">
          {label && href && (
            <ButtonLink href={href} variant="dark" arrow>
              {label}
            </ButtonLink>
          )}
        </SectionHeading>
        <div data-reveal className="mt-10 flex flex-wrap items-end justify-between gap-x-8 md:mt-14">
          {phone && (
            <a
              href={phoneHref(phone)}
              className="display-heading pb-10 text-[clamp(3rem,9vw,8.500rem)] whitespace-nowrap underline decoration-transparent decoration-[6px] underline-offset-8 transition-colors hover:decoration-ink focus-visible:outline-3 focus-visible:outline-ink md:pb-14"
            >
              {phone}
            </a>
          )}
          <Truck className="truck-on-reveal ml-auto w-64 [--truck-cab:#fff] md:w-80 xl:w-96" />
        </div>
      </Container>
    </section>
  );
}
