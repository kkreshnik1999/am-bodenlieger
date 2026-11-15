"use client";

import Image from "next/image";
import { homepageContent } from "@/data/homepage";
import { projects, projectsDisclaimer } from "@/data/projects";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn, Stagger, StaggerItem } from "@/components/ui/FadeIn";

export function ProjectsPreview() {
  const featured = projects.find((project) => project.featured) ?? projects[0];
  const rest = projects
    .filter((project) => project.id !== featured?.id)
    .slice(0, 3);
  const { projects: content } = homepageContent;

  return (
    <Section tone="soft" id="projekte">
      <Container>
        <FadeIn className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={content.eyebrow}
            title={content.title}
            description="Einblicke in Stilrichtungen und Raumstimmungen – als Orientierung für Ihr eigenes Projekt."
          />
          <Button href="/projekte" variant="outline" className="shrink-0" withArrow>
            Alle Beispiele ansehen
          </Button>
        </FadeIn>

        <p className="mt-8 max-w-2xl text-xs leading-relaxed text-text-muted/80">
          {projectsDisclaimer}
        </p>

        <div className="mt-12 grid gap-4 lg:grid-cols-12 lg:gap-5">
          {featured ? (
            <FadeIn className="group relative min-h-[26rem] overflow-hidden lg:col-span-7 lg:min-h-[34rem]">
              <Image
                src={featured.image.src}
                alt={featured.image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="hover-zoom object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="text-[0.6875rem] uppercase tracking-[0.2em] text-beige">
                  {featured.style}
                </p>
                <h3 className="mt-2 font-display text-[1.85rem] tracking-[-0.02em] text-background sm:text-[2.15rem]">
                  {featured.title}
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-background/70">
                  {featured.description}
                </p>
              </div>
            </FadeIn>
          ) : null}

          <Stagger className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:gap-5">
            {rest.map((project) => (
              <StaggerItem key={project.id}>
                <article className="group relative min-h-[15rem] overflow-hidden sm:min-h-[16.5rem] lg:min-h-[10.5rem]">
                  <Image
                    src={project.image.src}
                    alt={project.image.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="hover-zoom object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/75 via-dark/15 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <p className="text-[0.625rem] uppercase tracking-[0.2em] text-beige">
                      {project.style}
                    </p>
                    <h3 className="mt-1.5 font-display text-xl tracking-[-0.02em] text-background">
                      {project.title}
                    </h3>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Container>
    </Section>
  );
}
