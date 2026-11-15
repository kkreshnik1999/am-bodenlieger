import type { SiteConfig } from "@/types";
import { footerNavigation, legalLinks, mainNavigation } from "./navigation";

/**
 * Central site + local SEO configuration.
 * Leave empty strings / empty arrays until real business data is supplied.
 * WhatsApp expects digits only (country code + number), e.g. 491701234567.
 */
export const siteConfig: SiteConfig = {
  name: "AM-Bodenleger",
  shortName: "AM. BODENLEGER",
  legalName: "AM-Bodenleger",
  tagline: "Der richtige Boden. Der perfekte Eindruck.",
  description:
    "AM-Bodenleger – professionelle Bodenverlegung und Bodenrenovierung. Parkett, Laminat und Vinylboden mit präzisem Handwerk und klarer Beratung.",
  locale: "de_DE",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.am-bodenleger.de",
  contact: {
    address: "",
    street: "",
    postalCode: "",
    city: "",
    phone: "",
    email: "",
    hours: "",
    whatsapp: "",
  },
  local: {
    serviceArea: "",
    country: "DE",
    latitude: "",
    longitude: "",
    openingHours: [],
  },
  legal: {
    legalForm: "",
    ownerName: "",
    contentResponsible: "",
    registerCourt: "",
    registerNumber: "",
    vatId: "",
  },
  keywords: [
    "Bodenleger",
    "Bodenverlegung",
    "Parkett verlegen",
    "Laminat verlegen",
    "Vinylboden verlegen",
    "Bodenrenovierung",
    "Professionelle Bodenverlegung",
    "AM-Bodenleger",
  ],
  ogImage: {
    src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
    alt: "Warmes Wohnzimmer mit hochwertigem Holzboden – AM-Bodenleger",
    width: 1200,
    height: 630,
  },
  navigation: mainNavigation,
  footerNavigation: footerNavigation,
  legalLinks: legalLinks,
};
