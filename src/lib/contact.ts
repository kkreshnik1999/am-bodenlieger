import { siteConfig } from "@/data/site";

/** Returns true when a contact value is deliberately configured. */
export function isContactConfigured(value?: string | null): boolean {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("[")) return false;
  if (/wird ergänzt/i.test(trimmed)) return false;
  return true;
}

export function getConfiguredPhone(): string | null {
  return isContactConfigured(siteConfig.contact.phone)
    ? siteConfig.contact.phone.trim()
    : null;
}

export function getConfiguredEmail(): string | null {
  return isContactConfigured(siteConfig.contact.email)
    ? siteConfig.contact.email.trim()
    : null;
}

export function getConfiguredStreet(): string | null {
  return isContactConfigured(siteConfig.contact.street)
    ? siteConfig.contact.street.trim()
    : null;
}

export function getConfiguredPostalCode(): string | null {
  return isContactConfigured(siteConfig.contact.postalCode)
    ? siteConfig.contact.postalCode.trim()
    : null;
}

export function getConfiguredCity(): string | null {
  return isContactConfigured(siteConfig.contact.city)
    ? siteConfig.contact.city.trim()
    : null;
}

export function getConfiguredAddress(): string | null {
  if (isContactConfigured(siteConfig.contact.address)) {
    return siteConfig.contact.address.trim();
  }

  const street = getConfiguredStreet();
  const postalCode = getConfiguredPostalCode();
  const city = getConfiguredCity();

  if (!street && !postalCode && !city) return null;

  return [street, [postalCode, city].filter(Boolean).join(" ")]
    .filter(Boolean)
    .join(", ");
}

export function getConfiguredHours(): string | null {
  return isContactConfigured(siteConfig.contact.hours)
    ? siteConfig.contact.hours.trim()
    : null;
}

export function getConfiguredWhatsApp(): string | null {
  return isContactConfigured(siteConfig.contact.whatsapp)
    ? siteConfig.contact.whatsapp.trim()
    : null;
}

export function getConfiguredServiceArea(): string | null {
  return isContactConfigured(siteConfig.local.serviceArea)
    ? siteConfig.local.serviceArea.trim()
    : null;
}

/** tel: href from a display phone number. */
export function toTelHref(phone: string): string {
  const normalized = phone.replace(/[^\d+]/g, "");
  return `tel:${normalized}`;
}

/** wa.me href — expects digits, optionally with leading +. */
export function toWhatsAppHref(whatsapp: string): string {
  const digits = whatsapp.replace(/\D/g, "");
  return `https://wa.me/${digits}`;
}

export function hasAnyConfiguredContact(): boolean {
  return Boolean(
    getConfiguredAddress() ||
      getConfiguredPhone() ||
      getConfiguredEmail() ||
      getConfiguredHours() ||
      getConfiguredWhatsApp(),
  );
}

export function hasPostalAddress(): boolean {
  return Boolean(
    getConfiguredStreet() && getConfiguredPostalCode() && getConfiguredCity(),
  );
}

export function getConfiguredLegalValue(value?: string | null): string | null {
  return isContactConfigured(value) ? value!.trim() : null;
}
