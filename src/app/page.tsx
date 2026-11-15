import type { Metadata } from "next";
import {
  Benefits,
  CtaSection,
  Hero,
  Introduction,
  Process,
  ProjectsPreview,
  ServicesPreview,
} from "@/components/sections";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Professionelle Bodenverlegung & Renovierung",
  description:
    "AM-Bodenleger: professionelle Bodenverlegung für Parkett, Laminat und Vinylboden. Sorgfältige Bodenrenovierung und klare Beratung – vom Untergrund bis zur Fertigstellung.",
  path: "/",
  keywords: [
    "Bodenleger",
    "Bodenverlegung",
    "Parkett verlegen",
    "Laminat verlegen",
    "Vinylboden verlegen",
  ],
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Introduction />
      <ServicesPreview />
      <Benefits />
      <ProjectsPreview />
      <Process />
      <CtaSection />
    </>
  );
}
