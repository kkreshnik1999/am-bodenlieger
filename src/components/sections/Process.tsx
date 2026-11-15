"use client";

import { homepageContent } from "@/data/homepage";
import { processSteps } from "@/data/process";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { FadeIn, Stagger, StaggerItem } from "@/components/ui/FadeIn";

export function Process() {
  return (
    <Section>
      <Container>
        <FadeIn className="max-w-3xl">
          <h2 className="font-display text-[2.2rem] text-dark sm:text-4xl lg:text-[3.25rem] lg:leading-[1.05]">
            {homepageContent.process.title}
          </h2>
        </FadeIn>

        <Stagger className="mt-16 grid gap-14 border-t border-border pt-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {processSteps.map((step) => (
            <StaggerItem key={step.id}>
              <article>
                <p
                  className="font-display text-beige"
                  style={{ fontSize: "clamp(3rem, 5vw, 4rem)" }}
                  aria-hidden
                >
                  {step.number}
                </p>
                <h3 className="mt-5 text-base font-medium tracking-[-0.01em] text-dark sm:text-lg">
                  <span className="sr-only">Schritt {step.number}: </span>
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.8] text-text-muted">
                  {step.description}
                </p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
