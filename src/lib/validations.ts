import { z } from "zod";

export const contactServiceValues = [
  "parkett",
  "laminat",
  "vinyl",
  "fliesen",
  "bad-kueche",
  "terrasse",
  "renovierung",
  "sockelleisten",
  "untergrund",
  "sonstiges",
] as const;

export const contactServiceLabels: Record<
  (typeof contactServiceValues)[number],
  string
> = {
  parkett: "Parkettverlegung",
  laminat: "Laminatverlegung",
  vinyl: "Vinyl & Designboden",
  fliesen: "Fliesenarbeiten",
  "bad-kueche": "Bad & Küche",
  terrasse: "Terrasse & Außenbereich",
  renovierung: "Bodenrenovierung & Sanierung",
  sockelleisten: "Sockelleisten",
  untergrund: "Untergrundvorbereitung",
  sonstiges: "Sonstiges",
};

export const contactProjectTypeValues = [
  "privat",
  "gewerblich",
  "renovierung",
  "neubau",
] as const;

export const contactProjectTypeLabels: Record<
  (typeof contactProjectTypeValues)[number],
  string
> = {
  privat: "Privater Wohnbereich",
  gewerblich: "Gewerblicher Bereich",
  renovierung: "Renovierungsprojekt",
  neubau: "Neubau",
};

export const contactTimelineValues = [
  "asap",
  "one-month",
  "three-months",
  "planning",
] as const;

export const contactTimelineLabels: Record<
  (typeof contactTimelineValues)[number],
  string
> = {
  asap: "So schnell wie möglich",
  "one-month": "Innerhalb eines Monats",
  "three-months": "Innerhalb von drei Monaten",
  planning: "Noch in Planung",
};

const optionalPhoneSchema = z
  .string()
  .trim()
  .max(40, "Die Telefonnummer ist zu lang.")
  .refine(
    (value) => value === "" || /^[+]?[\d\s()/.-]{6,40}$/.test(value),
    "Bitte geben Sie eine gültige Telefonnummer ein.",
  );

const optionalPostalCodeSchema = z
  .string()
  .trim()
  .max(10, "Die Postleitzahl ist zu lang.")
  .refine(
    (value) => value === "" || /^\d{5}$/.test(value),
    "Bitte geben Sie eine gültige Postleitzahl ein (5 Ziffern).",
  );

/**
 * Client + server shared schema for contact inquiries.
 * `website` is a honeypot and must remain empty for real users.
 */
export const contactFormSchema = z.object({
  firstName: z
    .string({ error: "Bitte geben Sie Ihren Vornamen ein." })
    .trim()
    .min(2, "Bitte geben Sie Ihren Vornamen ein.")
    .max(60, "Der Vorname ist zu lang."),
  lastName: z
    .string({ error: "Bitte geben Sie Ihren Nachnamen ein." })
    .trim()
    .min(2, "Bitte geben Sie Ihren Nachnamen ein.")
    .max(60, "Der Nachname ist zu lang."),
  email: z
    .email("Bitte geben Sie eine gültige E-Mail-Adresse ein.")
    .max(120, "Die E-Mail-Adresse ist zu lang."),
  phone: optionalPhoneSchema,
  service: z.enum(contactServiceValues, {
    error: "Bitte wählen Sie eine gewünschte Leistung.",
  }),
  projectType: z.enum(contactProjectTypeValues, {
    error: "Bitte wählen Sie eine Projektart.",
  }),
  timeline: z.enum(contactTimelineValues, {
    error: "Bitte wählen Sie einen gewünschten Zeitraum.",
  }),
  postalCode: optionalPostalCodeSchema,
  message: z
    .string({ error: "Bitte beschreiben Sie Ihr Projekt." })
    .trim()
    .min(10, "Bitte beschreiben Sie Ihr Projekt etwas ausführlicher.")
    .max(2000, "Die Nachricht ist zu lang."),
  privacy: z
    .boolean({ error: "Bitte stimmen Sie der Datenschutzerklärung zu." })
    .refine((value) => value === true, {
      message: "Bitte stimmen Sie der Datenschutzerklärung zu.",
    }),
  website: z.string().max(200).optional().or(z.literal("")),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

/** Payload accepted by the API (privacy may arrive as boolean or string). */
export const contactApiSchema = contactFormSchema.extend({
  phone: z.union([optionalPhoneSchema, z.undefined()]).transform((v) => v ?? ""),
  postalCode: z
    .union([optionalPostalCodeSchema, z.undefined()])
    .transform((v) => v ?? ""),
  website: z.union([z.string().max(200), z.undefined()]).transform((v) => v ?? ""),
  privacy: z
    .union([
      z.literal(true),
      z.literal("true"),
      z.literal("on"),
      z.boolean(),
    ])
    .refine((value) => value === true || value === "true" || value === "on", {
      message: "Bitte stimmen Sie der Datenschutzerklärung zu.",
    }),
});
