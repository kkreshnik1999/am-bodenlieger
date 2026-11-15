import type { Metadata } from "next";
import Image from "next/image";
import { aboutContent } from "@/data/about";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FadeIn, Stagger, StaggerItem } from "@/components/ui/FadeIn";
import { PageIntro } from "@/components/ui/PageIntro";
import { Section } from "@/components/ui/Section";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Über uns – Bodenleger mit Qualitätsanspruch",
  description:
    "Über AM-Bodenleger: Philosophie, Handwerk und Beratung für professionelle Bodenverlegung – präzise, klar und ohne leere Versprechen.",
  path: "/ueber-uns",
  keywords: ["Bodenleger", "Professionelle Bodenverlegung", "Handwerk"],
});

export default function UeberUnsPage() {
  const { hero, philosophy, craftsmanship, consultation, principles, cta } =
    aboutContent;

  return (
    <>
      <PageIntro
        eyebrow={hero.eyebrow}
        title={hero.title}
        description={hero.description}
      />

      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <FadeIn className="lg:col-span-5">
              <p className="eyebrow mb-5">{philosophy.eyebrow}</p>
              <h2 className="font-display text-[2.2rem] text-dark sm:text-4xl lg:text-[3.1rem] lg:leading-[1.05]">
                {philosophy.title}
              </h2>
            </FadeIn>
            <FadeIn className="lg:col-span-6 lg:col-start-7" delay={0.08}>
              <p className="text-[0.975rem] leading-[1.75] text-text-muted sm:text-lg">
                {philosophy.text}
              </p>
            </FadeIn>
          </div>
        </Container>
      </Section>

      <Section tone="soft">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
            <FadeIn className="lg:col-span-6">
              <div className="group relative aspect-[4/5] overflow-hidden">
                <Image
                  src={craftsmanship.image.src}
                  alt={craftsmanship.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="hover-zoom object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                />
              </div>
            </FadeIn>
            <FadeIn className="lg:col-span-5 lg:col-start-8" delay={0.08}>
              <p className="eyebrow mb-5">{craftsmanship.eyebrow}</p>
              <h2 className="font-display text-[2.2rem] text-dark sm:text-4xl lg:text-[3.1rem] lg:leading-[1.05]">
                {craftsmanship.title}
              </h2>
              <p className="mt-6 text-[0.975rem] leading-[1.75] text-text-muted sm:text-lg">
                {craftsmanship.text}
              </p>
            </FadeIn>
          </div>
        </Container>
      </Section>

      <Section>
        <Container narrow>
          <FadeIn>
            <p className="eyebrow mb-5">{consultation.eyebrow}</p>
            <h2 className="font-display text-[2.2rem] text-dark sm:text-4xl lg:text-[3.1rem] lg:leading-[1.05]">
              {consultation.title}
            </h2>
            <p className="mt-6 text-[0.975rem] leading-[1.75] text-text-muted sm:text-lg">
              {consultation.text}
            </p>
          </FadeIn>
        </Container>
      </Section>

      <Section tone="soft">
        <Container>
          <FadeIn className="max-w-2xl">
            <h2 className="font-display text-[2.2rem] text-dark sm:text-4xl lg:text-[3.1rem] lg:leading-[1.05]">
              Unsere Arbeitsprinzipien
            </h2>
          </FadeIn>

          <Stagger className="mt-14 grid gap-10 border-t border-border pt-12 sm:grid-cols-2 sm:gap-x-12 sm:gap-y-14">
            {principles.map((principle, index) => (
              <StaggerItem key={principle.id}>
                <article className="max-w-md">
                  <p className="text-[0.6875rem] font-medium tracking-[0.2em] text-wood">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-5 font-display text-[1.65rem] tracking-[-0.02em] text-dark sm:text-[1.85rem]">
                    {principle.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.7] text-text-muted sm:text-[0.975rem]">
                    {principle.description}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      <Section tone="dark">
        <Container>
          <FadeIn className="max-w-2xl">
            <div className="mb-8 h-px w-12 bg-beige/50" aria-hidden />
            <h2 className="font-display text-[2.2rem] text-background sm:text-4xl lg:text-[3.25rem] lg:leading-[1.05]">
              {cta.title}
            </h2>
            <p className="mt-5 text-[0.975rem] leading-[1.7] text-background/65 sm:text-lg">
              {cta.description}
            </p>
            <div className="mt-9">
              <Button href={cta.buttonHref} variant="secondary" size="lg" withArrow>
                {cta.buttonLabel}
              </Button>
            </div>
          </FadeIn>
        </Container>
      </Section>
    </>
  );
}
