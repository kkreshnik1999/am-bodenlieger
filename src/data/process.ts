import type { ProcessStep } from "@/types";

export const processSteps: ProcessStep[] = [
  {
    id: "beratung",
    number: "01",
    title: "Beratung",
    description:
      "Wir besprechen Ihr Vorhaben, die Raumsituation und mögliche Materialrichtungen.",
  },
  {
    id: "planung",
    number: "02",
    title: "Planung",
    description:
      "Aufbau, Ablauf und Details werden abgestimmt – transparent und nachvollziehbar.",
  },
  {
    id: "verlegung",
    number: "03",
    title: "Verlegung",
    description:
      "Präzise Ausführung mit Fokus auf Untergrund, Fugenbild und saubere Übergänge.",
  },
  {
    id: "fertigstellung",
    number: "04",
    title: "Fertigstellung",
    description:
      "Abschlussarbeiten und Übergabe – Ihr neuer Boden ist bereit für den Alltag.",
  },
];
