import type { ProjectCategory, ProjectItem } from "@/types";

export const projectCategories: {
  id: ProjectCategory | "alle";
  label: string;
}[] = [
  { id: "alle", label: "Alle" },
  { id: "parkett", label: "Parkett" },
  { id: "fischgraet", label: "Fischgrätparkett" },
  { id: "vinyl", label: "Vinyl" },
  { id: "laminat", label: "Laminat" },
  { id: "renovierung", label: "Renovierung" },
];

/**
 * Illustrative visual examples only — not claimed company projects.
 * Replace with real photography once available.
 */
export const projects: ProjectItem[] = [
  {
    id: "eichenparkett",
    title: "Eichenparkett",
    style: "Massivholz · Wohnraum",
    category: "parkett",
    description:
      "Warme Eichenoptik mit ruhigem Dielenbild für großzügige Wohnbereiche.",
    image: {
      src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=80",
      alt: "Luxuriöses Wohnzimmer mit Eichenparkett und natürlichem Licht",
      width: 2000,
      height: 1333,
    },
    featured: true,
  },
  {
    id: "fischgraet",
    title: "Fischgrätparkett",
    style: "Klassisch · Repräsentativ",
    category: "fischgraet",
    description:
      "Charakterstarke Verlegung mit klarer Geometrie und zeitloser Präsenz.",
    image: {
      src: "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=1600&q=80",
      alt: "Eleganter Innenraum mit Fischgrätparkett",
      width: 1600,
      height: 2000,
    },
  },
  {
    id: "vinyl-modern",
    title: "Modernes Vinyl",
    style: "Designboden · Alltag",
    category: "vinyl",
    description:
      "Ruhige Oberflächenwirkung mit robuster Nutzungseigenschaft.",
    image: {
      src: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=80",
      alt: "Modernes Interieur mit hellem Designboden",
      width: 1600,
      height: 1200,
    },
  },
  {
    id: "laminat",
    title: "Laminatboden",
    style: "Funktional · Klar",
    category: "laminat",
    description:
      "Präzise verlegte Laminatflächen mit zurückhaltender, architektonischer Wirkung.",
    image: {
      src: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1600&q=80",
      alt: "Heller Raum mit modernem Laminatboden",
      width: 1600,
      height: 1200,
    },
  },
  {
    id: "renovierung-hell",
    title: "Bodenrenovierung",
    style: "Aufarbeitung · Wohnraum",
    category: "renovierung",
    description:
      "Beispielhafte Raumwirkung nach einer sorgfältigen Erneuerung des Bodenbildes.",
    image: {
      src: "https://images.unsplash.com/photo-1600585154084-4e5fe7c39198?auto=format&fit=crop&w=1600&q=80",
      alt: "Helles Interieur als Stilbeispiel für Bodenrenovierung",
      width: 1600,
      height: 1200,
    },
  },
  {
    id: "parkett-wohnraum",
    title: "Parkett im Wohnbereich",
    style: "Holz · Offen",
    category: "parkett",
    description:
      "Offene Raumstruktur mit warmer Holzoptik und klarer Lichtführung.",
    image: {
      src: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1600&q=80",
      alt: "Offener Wohnraum mit hochwertigem Holzboden",
      width: 1600,
      height: 1066,
    },
  },
  {
    id: "vinyl-objekt",
    title: "Vinyl im Alltag",
    style: "Pflegeleicht · Modern",
    category: "vinyl",
    description:
      "Zurückhaltende Designbodenoptik für moderne, stark genutzte Räume.",
    image: {
      src: "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?auto=format&fit=crop&w=1600&q=80",
      alt: "Modernes Interieur mit pflegeleichtem Designboden",
      width: 1600,
      height: 1066,
    },
  },
  {
    id: "fischgraet-detail",
    title: "Fischgrät im Detail",
    style: "Geometrie · Charakter",
    category: "fischgraet",
    description:
      "Ausdrucksstarkes Verlegebild mit architektonischer Präsenz.",
    image: {
      src: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1600&q=80",
      alt: "Stilvolles Interieur mit charakterstarkem Holzboden",
      width: 1600,
      height: 2000,
    },
  },
  {
    id: "laminat-klar",
    title: "Laminat mit klarer Linie",
    style: "Alltag · Struktur",
    category: "laminat",
    description:
      "Ruhige Flächenwirkung für Arbeits- und Wohnbereiche mit klarer Struktur.",
    image: {
      src: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80",
      alt: "Heller Raum mit klarer Bodenstruktur",
      width: 1600,
      height: 1066,
    },
  },
  {
    id: "renovierung-detail",
    title: "Erneuerte Bodenfläche",
    style: "Renovierung · Detail",
    category: "renovierung",
    description:
      "Illustratives Beispiel für ein gepflegtes, erneuertes Erscheinungsbild.",
    image: {
      src: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1600&q=80",
      alt: "Wohnraum als Stilbeispiel für renovierte Bodenflächen",
      width: 1600,
      height: 1066,
    },
  },
];

export const projectsDisclaimer =
  "Die abgebildeten Motive sind illustrative Stilbeispiele und keine dokumentierten Projektfotos von AM-Bodenleger. Echte Referenzen werden ergänzt, sobald freigegebene Aufnahmen vorliegen.";
