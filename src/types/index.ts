export type NavItem = {
  label: string;
  href: string;
  description?: string;
};

export type MediaAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ServiceItem = {
  id: string;
  number: string;
  title: string;
  summary: string;
  description: string;
  benefits: string[];
  href: string;
  image: MediaAsset;
};

export type ProjectCategory =
  | "parkett"
  | "fischgraet"
  | "vinyl"
  | "laminat"
  | "renovierung";

export type ProjectItem = {
  id: string;
  title: string;
  style: string;
  description: string;
  category: ProjectCategory;
  image: MediaAsset;
  featured?: boolean;
};

export type BenefitItem = {
  id: string;
  title: string;
  description: string;
};

export type ProcessStep = {
  id: string;
  number: string;
  title: string;
  description: string;
};

export type AboutPrinciple = {
  id: string;
  title: string;
  description: string;
};

export type OpeningHoursEntry = {
  /** Schema.org day, e.g. Monday */
  dayOfWeek: string;
  opens: string;
  closes: string;
};

export type SiteContactPlaceholders = {
  /** Full display address line (optional convenience field). */
  address: string;
  street: string;
  postalCode: string;
  city: string;
  phone: string;
  email: string;
  hours: string;
  /** Digits for wa.me, e.g. 491701234567 — leave empty until configured. */
  whatsapp: string;
};

export type SiteLocalSeo = {
  /** Region or cities served — leave empty until confirmed. */
  serviceArea: string;
  /** Country code, default DE */
  country: string;
  /** Optional geo coordinates once verified */
  latitude: string;
  longitude: string;
  openingHours: OpeningHoursEntry[];
};

/** Optional Impressum fields — leave empty until confirmed by the business. */
export type SiteLegalInfo = {
  /** e.g. Einzelunternehmen, GmbH — empty until confirmed */
  legalForm: string;
  /** Vertretungsberechtigte Person / Inhaber */
  ownerName: string;
  /** Verantwortlicher i. S. d. § 18 Abs. 2 MStV */
  contentResponsible: string;
  /** Registergericht */
  registerCourt: string;
  /** Handelsregisternummer */
  registerNumber: string;
  /** USt-IdNr. */
  vatId: string;
};

export type SiteConfig = {
  name: string;
  shortName: string;
  legalName: string;
  tagline: string;
  description: string;
  locale: string;
  url: string;
  contact: SiteContactPlaceholders;
  local: SiteLocalSeo;
  legal: SiteLegalInfo;
  keywords: string[];
  ogImage: MediaAsset;
  navigation: NavItem[];
  footerNavigation: NavItem[];
  legalLinks: NavItem[];
};

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "ghost"
  | "outline"
  | "outlineLight"
  | "light";
export type ButtonSize = "sm" | "md" | "lg";

export type ContactServiceOption =
  | "parkett"
  | "laminat"
  | "vinyl"
  | "fliesen"
  | "bad-kueche"
  | "terrasse"
  | "renovierung"
  | "sockelleisten"
  | "untergrund"
  | "sonstiges";
