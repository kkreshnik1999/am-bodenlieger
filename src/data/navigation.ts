import type { NavItem } from "@/types";

export const mainNavigation: NavItem[] = [
  {
    label: "Startseite",
    href: "/",
    description: "Willkommen bei AM-Bodenleger",
  },
  {
    label: "Leistungen",
    href: "/leistungen",
    description: "Bodenverlegung und Renovierung im Überblick",
  },
  {
    label: "Projekte",
    href: "/projekte",
    description: "Raumbeispiele und Stilrichtungen",
  },
  {
    label: "Über uns",
    href: "/ueber-uns",
    description: "Arbeitsweise und Qualitätsanspruch",
  },
  {
    label: "Kontakt",
    href: "/kontakt",
    description: "Beratung und Anfrage",
  },
];

export const footerNavigation: NavItem[] = [
  { label: "Startseite", href: "/" },
  { label: "Leistungen", href: "/leistungen" },
  { label: "Projekte", href: "/projekte" },
  { label: "Über uns", href: "/ueber-uns" },
  { label: "Kontakt", href: "/kontakt" },
];

export const legalLinks: NavItem[] = [
  { label: "Impressum", href: "/impressum" },
  { label: "Datenschutz", href: "/datenschutz" },
];
