"use client";

import Image from "next/image";
import type { ServiceItem } from "@/types";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { cn } from "@/lib/utils";

type ServiceDetailProps = {
  service: ServiceItem;
  reverse?: boolean;
  tone?: "default" | "soft";
};

export function ServiceDetail({
  service,
  reverse = false,
  tone = "default",
}: ServiceDetailProps) {
  return (
    <section
      id={service.id}
      className={cn(
        "scroll-mt-28 py-16 md:py-24 lg:py-28",
        tone === "soft" ? "bg-surface-soft" : "bg-background",
      )}
    >
      <Container>
        <div
          className={cn(
            "grid items-center gap-12 lg:grid-cols-12 lg:gap-16 xl:gap-20",
            reverse && "lg:[&>*:first-child]:order-2",
          )}
        >
          <FadeIn className="lg:col-span-6" direction="none">
            <div className="group relative aspect-[4/5] overflow-hidden sm:aspect-[5/6] lg:aspect-[4/5]">
              <Image
                src={service.image.src}
                alt={service.image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover-zoom"
              />
              <span className="absolute left-5 top-5 text-[0.6875rem] font-medium tracking-[0.2em] text-background/90">
                {service.number}
              </span>
            </div>
          </FadeIn>

          <FadeIn className="lg:col-span-5 lg:col-start-8" delay={0.08}>
            <p className="eyebrow mb-5">Leistung {service.number}</p>
            <h2 className="font-display text-[2.15rem] text-dark sm:text-4xl lg:text-[3rem] lg:leading-[1.05]">
              {service.title}
            </h2>
            <p className="mt-6 text-[0.975rem] leading-[1.75] text-text-muted sm:text-lg">
              {service.description}
            </p>

            <ul className="mt-9 space-y-4 border-t border-border pt-8">
              {service.benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-4 text-sm leading-[1.65] text-text sm:text-[0.9375rem]"
                >
                  <span
                    className="mt-2.5 h-px w-4 shrink-0 bg-wood"
                    aria-hidden
                  />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <Button href="/kontakt" size="lg" withArrow>
                Beratung anfragen
              </Button>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
