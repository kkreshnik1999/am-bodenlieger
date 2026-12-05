import type { Metadata } from "next";
import { ContactDetails } from "@/components/ui/ContactDetails";
import { ContactForm } from "@/components/ui/ContactForm";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { PageIntro } from "@/components/ui/PageIntro";
import { Section } from "@/components/ui/Section";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Kontakt – Angebot für Bodenverlegung anfragen",
  description:
    "Kontaktieren Sie AM-Bodenleger für professionelle Bodenverlegung, Parkett, Laminat, Vinylboden oder Bodenrenovierung. Anfrageformular und Beratung.",
  path: "/kontakt",
  keywords: ["Bodenleger Kontakt", "Bodenverlegung Anfrage", "Angebot Bodenleger"],
});

export default function KontaktPage() {
  return (
    <>
      <PageIntro
        eyebrow="Kontakt"
        title="Lassen Sie uns über Ihr Projekt sprechen."
        description="Sie planen einen neuen Boden oder eine Renovierung? Wir freuen uns auf Ihre Anfrage."
      />

      <Section>
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16 xl:gap-20">
            <FadeIn className="lg:col-span-4">
              <ContactDetails />
            </FadeIn>

            <FadeIn className="lg:col-span-8" delay={0.08}>
              <div className="bg-surface-soft p-6 sm:p-8 lg:p-10">
                <h2 className="font-display text-[1.85rem] tracking-[-0.02em] text-dark sm:text-[2.15rem]">
                  Anfrageformular
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-[1.7] text-text-muted">
                  Beschreiben Sie Ihr Vorhaben möglichst konkret – so können wir
                  Ihre Anfrage besser einordnen.
                </p>
                <div className="mt-8">
                  <ContactForm />
                </div>
              </div>
            </FadeIn>
          </div>
        </Container>
      </Section>
    </>
  );
}
