"use client";

import Image from "next/image";
import { homepageContent } from "@/data/homepage";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { FadeIn } from "@/components/ui/FadeIn";

export function Introduction() {
  const { introduction } = homepageContent;

  return (
    <Section className="overflow-hidden">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-20 xl:gap-28">
          <FadeIn className="lg:col-span-5">
            <p className="eyebrow mb-7">{introduction.eyebrow}</p>
            <h2 className="font-display text-[2.2rem] text-dark sm:text-4xl lg:text-[3.15rem] lg:leading-[1.05]">
              <span className="block">{introduction.titleLine1}</span>
              <span className="block">{introduction.titleLine2}</span>
            </h2>
            <p className="mt-8 max-w-md text-[0.975rem] leading-[1.8] text-text-muted sm:text-lg">
              {introduction.text}
            </p>
            <div className="mt-12 h-px w-14 bg-beige" aria-hidden />
          </FadeIn>

          <FadeIn className="lg:col-span-7" delay={0.1} direction="none">
            <div className="group relative aspect-[4/5] overflow-hidden sm:aspect-[5/6] lg:aspect-[4/5]">
              <Image
                src={introduction.image.src}
                alt={introduction.image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="hover-zoom object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              />
            </div>
          </FadeIn>
        </div>
      </Container>
    </Section>
  );
}
