import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { BulletList } from "@/components/BulletList";
import { ButtonLink } from "@/components/ButtonLink";
import { Container } from "@/components/Container";
import { Hero } from "@/components/Hero";
import { InquirySection } from "@/components/InquirySection";
import { INQUIRY_ANCHOR } from "@/components/InquirySection/anchor";
import { Markdown } from "@/components/Markdown";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceList } from "@/components/ServiceList";
import { StructuredData } from "@/components/StructuredData";
import { getServiceBySlug, getServices } from "@/lib/directus/services";
import { getSiteSettings } from "@/lib/directus/settings";
import { pageMetadata } from "@/lib/page-metadata";
import { getRuntimeEnv } from "@/lib/runtime-env";
import { buildService } from "@/lib/structured-data";

export async function generateMetadata({ params }: PageProps<"/sluzby/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) {
    notFound();
  }
  return pageMetadata({
    path: `/sluzby/${service.slug}`,
    title: service.title,
    description: service.seo_description || service.summary,
    image: service.image,
  });
}

export default async function ServicePage({ params }: PageProps<"/sluzby/[slug]">) {
  const { slug } = await params;
  // Stejný fetch jako v generateMetadata – Next.js ho v rámci požadavku provede jen jednou
  // Texty šablony stránky služby jsou v Nastavení webu (Stránka jednotlivé služby)
  const [service, services, settings, env] = await Promise.all([
    getServiceBySlug(slug),
    getServices(),
    getSiteSettings(),
    getRuntimeEnv(),
  ]);
  if (!service) {
    notFound();
  }
  const otherServices = services.filter((item) => item.id !== service.id);

  return (
    <>
      <StructuredData
        data={buildService({
          siteUrl: env.SITE_URL,
          title: service.title,
          slug: service.slug,
          description: service.seo_description || service.summary,
          image: service.image,
        })}
      />
      <Hero
        title={service.title}
        text={service.intro || service.summary}
        imageUrl={service.image}
        eyebrow={
          <Link href="/sluzby" className="underline-offset-4 hover:underline">
            ← Všechny služby
          </Link>
        }
      >
        {settings.service_cta_label && (
          <ButtonLink href={`#${INQUIRY_ANCHOR}`} variant="primary-on-dark" arrow>
            {settings.service_cta_label}
          </ButtonLink>
        )}
      </Hero>

      <Section>
        <div className="grid gap-x-8 gap-y-12 lg:grid-cols-12">
          <div data-reveal className="text-lg text-ink/80 lg:col-span-7">
            {service.content && <Markdown content={service.content} />}
          </div>
          {service.highlights && service.highlights.length > 0 && (
            <aside data-reveal className="self-start bg-surface p-8 md:p-10 lg:col-span-5">
              {settings.service_highlights_title && (
                <h2 className="display-heading text-4xl">{settings.service_highlights_title}</h2>
              )}
              <div className="mt-6">
                <BulletList items={service.highlights.map((item) => item.text)} />
              </div>
            </aside>
          )}
        </div>
      </Section>

      {otherServices.length > 0 && (
        <section className="bg-white pb-20 md:pb-28">
          <Container>
            <SectionHeading eyebrow={settings.service_other_eyebrow} title={settings.service_other_title} />
            <div className="mt-10">
              <ServiceList services={otherServices} />
            </div>
          </Container>
        </section>
      )}

      <InquirySection
        eyebrow={settings.service_form_eyebrow}
        title={settings.service_form_title}
        text={settings.service_form_text}
        location={settings.service_form_location}
        privacyPage={settings.privacy_page}
      />
    </>
  );
}
