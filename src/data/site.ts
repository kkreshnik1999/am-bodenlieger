import type { SiteConfig } from "@/types";
import { footerNavigation, legalLinks, mainNavigation } from "./navigation";
import { media } from "./media";

export const siteSocial = {
  tiktok: "https://www.tiktok.com/@almedinmurseli1",
} as const;

export const siteConfig: SiteConfig = {
  name: "AM Bodenleger",
  shortName: "AM Bodenleger",
  legalName: "AM Bodenleger",
  tagline: "Böden & Fliesen, die Räume verändern.",
  description:
    "Professionelle Boden- und Fliesenarbeiten in Düsseldorf und Umgebung – mit sauberer Ausführung, klarer Kommunikation und einem Blick für Details.",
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
    "Parkett verlegen",
    "Vinylboden",
    "Badsanierung",
    "AM Bodenleger",
  ],
  ogImage: {
    src: media.interior.remote,
    alt: media.interior.alt,
    width: 1200,
    height: 630,
  },
  navigation: mainNavigation,
  footerNavigation: footerNavigation,
  legalLinks: legalLinks,
};