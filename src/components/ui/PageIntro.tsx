import type { ReactNode } from "react";
import { Container } from "./Container";
import { FadeIn } from "./FadeIn";

type PageIntroProps = {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
};

export function PageIntro({ eyebrow, title, description }: PageIntroProps) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-background pt-32 pb-20 md:pt-40 md:pb-24 lg:pb-28">
      <Container>
        <FadeIn className="max-w-4xl">
          {eyebrow ? <p className="eyebrow mb-6 md:mb-7">{eyebrow}</p> : null}
          <h1 className="font-display text-[2.5rem] text-dark sm:text-5xl md:text-6xl lg:text-[4.25rem] lg:leading-[1.02]">
            {title}
          </h1>
          {description ? (
            <div className="mt-7 max-w-2xl text-[0.975rem] leading-[1.8] text-text-muted sm:mt-8 sm:text-lg">
              {description}
            </div>
          ) : null}
        </FadeIn>
      </Container>
    </section>
  );
}
