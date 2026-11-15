"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { homepageContent } from "@/data/homepage";
import { services } from "@/data/services";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn, Stagger, StaggerItem } from "@/components/ui/FadeIn";

export function ServicesPreview() {
  return (
    <Section id="leistungen" tone="soft">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow={homepageContent.services.eyebrow}
            title={homepageContent.services.title}
            description="Von der Untergrundvorbereitung bis zur finalen Bodenverlegung – Parkett, Laminat, Vinyl und Renovierung mit klarem Fokus auf Präzision."
          />
        </FadeIn>

        <Stagger className="mt-16 grid gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <StaggerItem key={service.id}>
              <Link
                href={service.href}
                className="group flex h-full flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-dark/5">
                  <Image
                    src={service.image.src}
                    alt={service.image.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className="hover-zoom object-cover transition-transform duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                  />
                  <span className="absolute left-4 top-4 text-[0.6875rem] font-medium tracking-[0.2em] text-background/90">
                    {service.number}
                  </span>
                </div>

                <div className="flex flex-1 flex-col pt-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-[1.45rem] tracking-[-0.02em] text-dark sm:text-[1.65rem]">
                      {service.title}
                    </h3>
                    <ArrowUpRight
                      className="mt-1 shrink-0 text-wood/70 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-wood"
                      size={17}
                      strokeWidth={1.6}
                    />
                  </div>
                  <p className="mt-2.5 text-sm leading-[1.7] text-text-muted">
                    {service.summary}
                  </p>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
