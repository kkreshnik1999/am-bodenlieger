"use client";

import { homepageContent } from "@/data/homepage";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { FadeIn } from "@/components/ui/FadeIn";

export function CtaSection() {
  const { cta } = homepageContent;

  return (
    <Section tone="dark">
      <Container>
        <FadeIn className="mx-auto max-w-3xl text-center">
          <div className="mx-auto mb-10 h-px w-10 bg-beige/45" aria-hidden />
          <h2 className="font-display text-[2.35rem] text-background sm:text-5xl lg:text-[3.75rem] lg:leading-[1.05]">
            {cta.title}
          </h2>
          <p className="mx-auto mt-7 max-w-lg text-[0.975rem] leading-[1.8] text-background/58 sm:text-lg">
            {cta.description}
          </p>
          <div className="mt-11">
            <Button href={cta.button.href} variant="secondary" size="lg" withArrow>
              {cta.button.label}
            </Button>
          </div>
        </FadeIn>
      </Container>
    </Section>
  );
}
