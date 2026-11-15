import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import {
  getConfiguredCity,
  getConfiguredEmail,
  getConfiguredPhone,
  getConfiguredPostalCode,
  getConfiguredServiceArea,
  getConfiguredStreet,
  hasPostalAddress,
  isContactConfigured,
} from "@/lib/contact";

const defaultTitle = `${siteConfig.name} | Professionelle Bodenverlegung & Renovierung`;

function absoluteUrl(path = "/"): string {
  const base = siteConfig.url.replace(/\/$/, "");
  if (!path || path === "/") return `${base}/`;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: defaultTitle,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: {
    canonical: absoluteUrl("/"),
    languages: {
      "de-DE": absoluteUrl("/"),
    },
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: absoluteUrl("/"),
    siteName: siteConfig.name,
    title: defaultTitle,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage.src,
        width: siteConfig.ogImage.width,
        height: siteConfig.ogImage.height,
        alt: siteConfig.ogImage.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: siteConfig.description,
    images: [siteConfig.ogImage.src],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "business",
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  },
  icons: {
    icon: [{ url: "/favicon.ico" }],
  },
};

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
};

/** Build unique metadata with canonical + social tags for a route. */
export function createPageMetadata({
  title,
  description,
  path,
  keywords = [],
  noIndex = false,
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = `${title} | ${siteConfig.name}`;

  return {
    title: {
      absolute: fullTitle,
    },
    description,
    keywords: [...siteConfig.keywords, ...keywords],
    alternates: {
      canonical: url,
      languages: {
        "de-DE": url,
      },
    },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      url,
      siteName: siteConfig.name,
      title: fullTitle,
      description,
      images: [
        {
          url: siteConfig.ogImage.src,
          width: siteConfig.ogImage.width,
          height: siteConfig.ogImage.height,
          alt: siteConfig.ogImage.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [siteConfig.ogImage.src],
    },
    robots: noIndex
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}

/** LocalBusiness / HomeAndConstructionBusiness JSON-LD using only verified fields. */
export function buildOrganizationJsonLd(): Record<string, unknown> {
  const phone = getConfiguredPhone();
  const email = getConfiguredEmail();
  const serviceArea = getConfiguredServiceArea();
  const street = getConfiguredStreet();
  const postalCode = getConfiguredPostalCode();
  const city = getConfiguredCity();

  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": `${absoluteUrl("/")}#business`,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    description: siteConfig.description,
    url: absoluteUrl("/"),
    image: siteConfig.ogImage.src,
    inLanguage: "de-DE",
    knowsAbout: [
      "Bodenleger",
      "Bodenverlegung",
      "Parkett verlegen",
      "Laminat verlegen",
      "Vinylboden verlegen",
      "Bodenrenovierung",
      "Professionelle Bodenverlegung",
    ],
    makesOffer: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Parkettverlegung",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Laminatverlegung",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Vinylbodenverlegung",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Bodenrenovierung",
        },
      },
    ],
  };

  if (phone) data.telephone = phone;
  if (email) data.email = email;

  if (hasPostalAddress()) {
    data.address = {
      "@type": "PostalAddress",
      streetAddress: street,
      postalCode,
      addressLocality: city,
      addressCountry: siteConfig.local.country || "DE",
    };
  }

  if (
    isContactConfigured(siteConfig.local.latitude) &&
    isContactConfigured(siteConfig.local.longitude)
  ) {
    data.geo = {
      "@type": "GeoCoordinates",
      latitude: siteConfig.local.latitude,
      longitude: siteConfig.local.longitude,
    };
  }

  if (serviceArea) {
    data.areaServed = serviceArea;
  } else {
    data.areaServed = {
      "@type": "Country",
      name: "Germany",
    };
  }

  if (siteConfig.local.openingHours.length > 0) {
    data.openingHoursSpecification = siteConfig.local.openingHours.map(
      (entry) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: `https://schema.org/${entry.dayOfWeek}`,
        opens: entry.opens,
        closes: entry.closes,
      }),
    );
  }

  return data;
}

export function buildWebsiteJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${absoluteUrl("/")}#website`,
    name: siteConfig.name,
    url: absoluteUrl("/"),
    description: siteConfig.description,
    inLanguage: "de-DE",
    publisher: {
      "@id": `${absoluteUrl("/")}#business`,
    },
  };
}

export { absoluteUrl };
