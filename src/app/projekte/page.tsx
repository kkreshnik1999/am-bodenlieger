import type { Metadata } from "next";
import { ProjectGallery } from "@/components/sections/ProjectGallery";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { PageIntro } from "@/components/ui/PageIntro";
import { Section } from "@/components/ui/Section";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Projekte & Stilbeispiele für Bodenverlegung",
  description:
    "Stilbeispiele für Parkett, Fischgrät, Vinyl, Laminat und Bodenrenovierung – Orientierung für professionelle Bodenverlegung mit AM-Bodenleger.",
  path: "/projekte",
  keywords: ["Bodenverlegung", "Parkett", "Vinylboden", "Bodenrenovierung"],
});

export default function ProjektePage() {
  return (
    <>
      <PageIntro
        eyebrow="Unsere Arbeit"
        title="Handwerk, das Räume verwandelt."
        description="Entdecken Sie verschiedene Bodenlösungen und gestalterische Möglichkeiten für Wohn- und Arbeitsräume."
      />

      <Section>
        <Container>
          <ProjectGallery />
        </Container>
      </Section>

      <Section tone="soft">
        <Container>
          <FadeIn className="flex flex-col gap-8 border-t border-border pt-2 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <h2 className="font-display text-[2rem] text-dark sm:text-3xl lg:text-[2.75rem]">
                Eigene Projektfotos folgen.
              </h2>
              <p className="mt-4 text-[0.975rem] leading-[1.7] text-text-muted">
                Bis zur Freigabe dokumentierter Aufnahmen dienen die gezeigten
                Motive ausschließlich als visuelle Orientierung – nicht als
                Nachweis realer AM-Bodenleger-Projekte.
              </p>
            </div>
            <Button href="/kontakt" className="shrink-0" withArrow>
              Projekt anfragen
            </Button>
          </FadeIn>
        </Container>
      </Section>
    </>
  );
}
