import type { SiteConfig } from "@/types";
import { footerNavigation, legalLinks, mainNavigation } from "./navigation";

/** Optional social profiles shown in the footer when set. */
export const siteSocial = {
  tiktok: "https://www.tiktok.com/@almedinmurseli1",
} as const;

/**
 * Central site + local SEO configuration.
 * Business contact details from the live AM Bodenleger profile.
 */
export const siteConfig: SiteConfig = {
  name: "AM-Bodenleger",
  shortName: "AM. BODENLEGER",
  legalName: "AM Bodenleger",
  tagline: "Der richtige Boden. Der perfekte Eindruck.",
  description:
    "AM-Bodenleger – professionelle Boden- und Fliesenarbeiten in Düsseldorf und Umgebung. Parkett, Laminat, Vinyl und Fliesen mit präzisem Handwerk und klarer Beratung.",
  locale: "de_DE",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://am-bodenleger.com",
  contact: {
    address: "Lilli-Marx-Straße 10, 40597 Düsseldorf",
    street: "Lilli-Marx-Straße 10",
    postalCode: "40597",
    city: "Düsseldorf",
    phone: "0176 61877792",
    email: "am-bodenleger@hotmail.com",
    hours: "",
    whatsapp: "",
  },
  local: {
    serviceArea: "Düsseldorf und Umgebung",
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
    "Bodenleger Düsseldorf",
    "Fliesenarbeiten Düsseldorf",
    "Bodenverlegung",
    "Parkett verlegen",
    "Laminat verlegen",
    "Vinylboden verlegen",
    "Bodenrenovierung",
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
