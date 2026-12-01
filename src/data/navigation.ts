import type { NavItem } from "@/types";

export const mainNavigation: NavItem[] = [
  { label: "Startseite", href: "/" },
  { label: "Leistungen", href: "/services" },
  { label: "Über uns", href: "/about" },
  { label: "Galerie", href: "/projekte" },
  { label: "Kontakt", href: "/contact" },
];

export const headerCallToAction = {
  label: "Jetzt anrufen",
  href: "tel:+4917661877792",
} as const;

export const footerNavigation: NavItem[] = [
  { label: "Kontakt", href: "/contact" },
  { label: "Anfrage & Termin", href: "/booking" },
  { label: "Datenschutz", href: "/privacy-policy" },
];

export const legalLinks: NavItem[] = [
  { label: "Impressum", href: "/impressum" },
  { label: "Datenschutz", href: "/privacy-policy" },
];