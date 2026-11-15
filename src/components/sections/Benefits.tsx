"use client";

import { benefits } from "@/data/benefits";
import { homepageContent } from "@/data/homepage";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { FadeIn, Stagger, StaggerItem } from "@/components/ui/FadeIn";

export function Benefits() {
  return (
    <Section>
      <Container>
        <FadeIn className="max-w-3xl">
          <h2 className="font-display text-[2.2rem] text-dark sm:text-4xl lg:text-[3.25rem] lg:leading-[1.05]">
            {homepageContent.benefits.title}
          </h2>
        </FadeIn>

        <Stagger className="mt-16 grid gap-12 border-t border-border pt-14 sm:grid-cols-2 sm:gap-x-14 sm:gap-y-16 lg:gap-x-20">
          {benefits.map((benefit, index) => (
            <StaggerItem key={benefit.id}>
              <article className="max-w-md">
                <p className="text-[0.6875rem] font-medium tracking-[0.28em] text-wood">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-5 font-display text-[1.65rem] tracking-[-0.02em] text-dark sm:text-[1.85rem]">
                  {benefit.title}
                </h3>
                <p className="mt-4 text-sm leading-[1.8] text-text-muted sm:text-[0.975rem]">
                  {benefit.description}
                </p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
