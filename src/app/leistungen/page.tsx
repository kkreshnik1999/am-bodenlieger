import type { Metadata } from "next";
import { services } from "@/data/services";
import { ServiceDetail } from "@/components/sections/ServiceDetail";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { PageIntro } from "@/components/ui/PageIntro";
import { Section } from "@/components/ui/Section";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Leistungen – Parkett, Laminat, Vinyl & Renovierung",
  description:
    "Bodenverlegung mit Anspruch: Parkett verlegen, Laminat verlegen, Vinylboden verlegen sowie Bodenrenovierung, Sockelleisten und Untergrundvorbereitung.",
  path: "/leistungen",
  keywords: [
    "Parkett verlegen",
    "Laminat verlegen",
    "Vinylboden verlegen",
    "Bodenrenovierung",
  ],
});

export default function LeistungenPage() {
  return (
    <>
      <PageIntro
        eyebrow="Unsere Leistungen"
        title="Bodenlösungen mit Qualität und Präzision."
        description="Von der ersten Beratung bis zur fachgerechten Bodenverlegung – wir kümmern uns um Ihren neuen Boden."
      />

      <nav
        aria-label="Leistungsübersicht"
        className="sticky top-[4.75rem] z-30 border-b border-border bg-background/95 backdrop-blur-xl lg:top-[5.5rem]"
      >
        <Container className="flex gap-1 overflow-x-auto py-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {services.map((service) => (
            <a
              key={service.id}
              href={`#${service.id}`}
              className="shrink-0 px-3 py-1.5 text-sm tracking-[0.02em] text-text-muted transition-colors hover:text-dark"
            >
              {service.title}
            </a>
          ))}
        </Container>
      </nav>

      {services.map((service, index) => (
        <ServiceDetail
          key={service.id}
          service={service}
          reverse={index % 2 === 1}
          tone={index % 2 === 1 ? "soft" : "default"}
        />
      ))}

      <Section tone="dark">
        <Container>
          <FadeIn className="max-w-2xl">
            <div className="mb-8 h-px w-12 bg-beige/50" aria-hidden />
            <h2 className="font-display text-[2.2rem] text-background sm:text-4xl lg:text-[3.25rem] lg:leading-[1.05]">
              Welche Leistung passt zu Ihrem Vorhaben?
            </h2>
            <p className="mt-5 text-[0.975rem] leading-[1.7] text-background/65 sm:text-lg">
              Schildern Sie kurz Ihr Projekt – wir unterstützen Sie bei der
              Einordnung von Material, Ablauf und nächsten Schritten.
            </p>
            <div className="mt-9">
              <Button href="/kontakt" variant="secondary" size="lg" withArrow>
                Jetzt unverbindlich anfragen
              </Button>
            </div>
          </FadeIn>
        </Container>
      </Section>
    </>
  );
}
