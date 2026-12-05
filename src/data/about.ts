import type { AboutPrinciple, MediaAsset } from "@/types";

export const aboutContent = {
  hero: {
    eyebrow: "ÜBER AM-BODENLEGER",
    title: "Leidenschaft für Böden. Anspruch an Qualität.",
    description:
      "Bei AM-Bodenleger in Düsseldorf stehen sorgfältige Arbeit, hochwertige Materialien und ein Auge fürs Detail im Mittelpunkt – für Böden und Fliesen mit Anspruch.",
  },
  philosophy: {
    eyebrow: "Unsere Philosophie",
    title: "Böden, die Räume tragen – nicht überladen.",
    text: "Ein guter Boden wirkt ruhig, präzise und selbstverständlich. Als Bodenleger denken wir Bodenverlegung von Material, Nutzung und Raumwirkung her – mit Klarheit statt Effekthascherei.",
  },
  craftsmanship: {
    eyebrow: "Qualität & Handwerk",
    title: "Sorgfalt in jedem Arbeitsschritt.",
    text: "Von der Untergrundprüfung bis zum finalen Abschluss achten wir auf saubere Linien, stimmige Übergänge und eine Ausführung, die dem Raum langfristig gerecht wird.",
    image: {
      src: "https://images.unsplash.com/photo-1600047509358-9dc75507daeb?auto=format&fit=crop&w=1800&q=80",
      alt: "Architektonischer Innenraum mit hochwertigem Holzboden",
      width: 1800,
      height: 1350,
    } satisfies MediaAsset,
  },
  consultation: {
    eyebrow: "Individuelle Beratung",
    title: "Zuhören. Einordnen. Empfehlen.",
    text: "Jedes Projekt beginnt mit einem Gespräch: Nutzung, Optik, Aufbau und Ablauf. So entstehen Empfehlungen, die zu Ihrem Vorhaben passen – verständlich und nachvollziehbar.",
  },
  principles: [
    {
      id: "klarheit",
      title: "Klare Absprachen",
      description:
        "Wir sprechen offen über Möglichkeiten, Abläufe und nächste Schritte – damit Entscheidungen auf einer soliden Grundlage entstehen.",
    },
    {
      id: "praezision",
      title: "Präzise Ausführung",
      description:
        "Details entscheiden über die Gesamtwirkung. Deshalb arbeiten wir mit Ruhe, Sorgfalt und einem hohen Anspruch an das sichtbare Ergebnis.",
    },
    {
      id: "material",
      title: "Material mit Maß",
      description:
        "Wir empfehlen Beläge und Systeme, die Optik, Haptik und Alltagstauglichkeit sinnvoll verbinden – ohne übertriebene Versprechen.",
    },
    {
      id: "raum",
      title: "Blick für den Raum",
      description:
        "Farbe, Format und Verlegebild wirken auf Proportion und Atmosphäre. Diesen Zusammenhang halten wir in Beratung und Umsetzung präsent.",
    },
  ] satisfies AboutPrinciple[],
  cta: {
    title: "Lassen Sie uns Ihr Vorhaben besprechen.",
    description:
      "Schildern Sie kurz Ihr Projekt – wir melden uns mit einer klaren Einschätzung zu den nächsten Schritten.",
    buttonLabel: "Zur Kontaktseite",
    buttonHref: "/kontakt",
  },
} as const;
