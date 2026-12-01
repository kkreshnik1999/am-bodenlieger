"use client";

import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import type { ReactNode } from "react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  contactFormSchema,
  contactProjectTypeLabels,
  contactProjectTypeValues,
  contactServiceLabels,
  contactServiceValues,
  contactTimelineLabels,
  contactTimelineValues,
  type ContactFormValues,
} from "@/lib/validations";

type FormStatus =
  | { type: "idle" }
  | { type: "success"; message: string }
  | { type: "error"; message: string };

type ContactFormProps = {
  variant?: "original" | "default";
};

export function ContactForm({ variant = "original" }: ContactFormProps) {
  const [status, setStatus] = useState<FormStatus>({ type: "idle" });
  const [isSending, setIsSending] = useState(false);
  const isOriginal = variant === "original";

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      service: undefined,
      projectType: undefined,
      timeline: undefined,
      postalCode: "",
      message: "",
      privacy: false,
      website: "",
    },
  });

  async function submitInquiry(values: ContactFormValues) {
    if (isSending || status.type === "success") return;

    setIsSending(true);
    setStatus({ type: "idle" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          website: values.website || "",
        }),
      });

      const payload = (await response.json()) as {
        status?: string;
        message?: string;
      };

      if (!response.ok || payload.status === "error") {
        setStatus({
          type: "error",
          message:
            payload.message ||
            "Die Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut.",
        });
        return;
      }

      reset();
      setStatus({
        type: "success",
        message:
          payload.message ||
          "Vielen Dank für Ihre Anfrage. Wir melden uns schnellstmöglich bei Ihnen.",
      });
    } catch {
      setStatus({
        type: "error",
        message:
          "Die Anfrage konnte nicht verarbeitet werden. Bitte prüfen Sie Ihre Verbindung und versuchen Sie es erneut.",
      });
    } finally {
      setIsSending(false);
    }
  }

  const onSubmit = handleSubmit(submitInquiry);
  const disabled = isSending || status.type === "success";

  const formClass = isOriginal ? "amb-contact-form-zone" : "contact-form-default";

  return (
    <form onSubmit={onSubmit} className={formClass} noValidate autoComplete="on">
      <div
        className="pointer-events-none absolute -left-[9999px] top-0 h-px w-px overflow-hidden opacity-0"
        aria-hidden
      >
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className={isOriginal ? "amb-form-grid-2" : "form-row-2"}>
        <Field
          original={isOriginal}
          label="Vorname"
          required
          error={errors.firstName?.message}
          htmlFor="contact-first-name"
        >
          <input
            id="contact-first-name"
            type="text"
            autoComplete="given-name"
            maxLength={60}
            disabled={disabled}
            {...register("firstName")}
          />
        </Field>

        <Field
          original={isOriginal}
          label="Nachname"
          required
          error={errors.lastName?.message}
          htmlFor="contact-last-name"
        >
          <input
            id="contact-last-name"
            type="text"
            autoComplete="family-name"
            maxLength={60}
            disabled={disabled}
            {...register("lastName")}
          />
        </Field>
      </div>

      <div className={isOriginal ? "amb-form-grid-2" : "form-row-2"}>
        <Field
          original={isOriginal}
          label="E-Mail-Adresse"
          required
          error={errors.email?.message}
          htmlFor="contact-email"
        >
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            maxLength={120}
            disabled={disabled}
            {...register("email")}
          />
        </Field>

        <Field
          original={isOriginal}
          label="Telefonnummer"
          optional
          error={errors.phone?.message}
          htmlFor="contact-phone"
        >
          <input
            id="contact-phone"
            type="tel"
            autoComplete="tel"
            maxLength={40}
            disabled={disabled}
            {...register("phone")}
          />
        </Field>
      </div>

      <Field
        original={isOriginal}
        label="Gewünschte Leistung"
        required
        error={errors.service?.message}
        htmlFor="contact-service"
      >
        <select
          id="contact-service"
          disabled={disabled}
          defaultValue=""
          {...register("service")}
        >
          <option value="" disabled>
            Bitte auswählen
          </option>
          {contactServiceValues.map((value) => (
            <option key={value} value={value}>
              {contactServiceLabels[value]}
            </option>
          ))}
        </select>
      </Field>

      <div className={isOriginal ? "amb-form-grid-2" : "form-row-2"}>
        <Field
          original={isOriginal}
          label="Projektart"
          required
          error={errors.projectType?.message}
          htmlFor="contact-project-type"
        >
          <select
            id="contact-project-type"
            disabled={disabled}
            defaultValue=""
            {...register("projectType")}
          >
            <option value="" disabled>
              Bitte auswählen
            </option>
            {contactProjectTypeValues.map((value) => (
              <option key={value} value={value}>
                {contactProjectTypeLabels[value]}
              </option>
            ))}
          </select>
        </Field>

        <Field
          original={isOriginal}
          label="Gewünschter Zeitraum"
          required
          error={errors.timeline?.message}
          htmlFor="contact-timeline"
        >
          <select
            id="contact-timeline"
            disabled={disabled}
            defaultValue=""
            {...register("timeline")}
          >
            <option value="" disabled>
              Bitte auswählen
            </option>
            {contactTimelineValues.map((value) => (
              <option key={value} value={value}>
                {contactTimelineLabels[value]}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field
        original={isOriginal}
        label="Postleitzahl"
        optional
        error={errors.postalCode?.message}
        htmlFor="contact-postal-code"
      >
        <input
          id="contact-postal-code"
          type="text"
          inputMode="numeric"
          autoComplete="postal-code"
          maxLength={10}
          disabled={disabled}
          {...register("postalCode")}
        />
      </Field>

      <Field
        original={isOriginal}
        label="Nachricht"
        required
        error={errors.message?.message}
        htmlFor="contact-message"
      >
        <textarea
          id="contact-message"
          rows={6}
          maxLength={2000}
          disabled={disabled}
          placeholder="Raum, gewünschter Belag, Zeitraum oder besondere Anforderungen…"
          {...register("message")}
        />
      </Field>

      <div className="amb-form-field">
        <label style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
          <input
            type="checkbox"
            disabled={disabled}
            {...register("privacy")}
            style={{ marginTop: 4 }}
          />
          <span style={{ fontSize: 14, lineHeight: 1.6, color: isOriginal ? "#42484d" : undefined }}>
            Ich habe die{" "}
            <Link href="/privacy-policy">Datenschutzerklärung</Link> und das{" "}
            <Link href="/impressum">Impressum</Link> zur Kenntnis genommen und stimme
            der Verarbeitung meiner Angaben zur Bearbeitung der Anfrage zu.
          </span>
        </label>
        {errors.privacy?.message ? (
          <p className="amb-form-error" role="alert">
            {errors.privacy.message}
          </p>
        ) : null}
      </div>

      {status.type === "success" ? (
        <div className="amb-form-status" role="status">
          {status.message}
        </div>
      ) : null}

      {status.type === "error" ? (
        <div className="amb-form-status amb-form-error" role="alert">
          {status.message}
        </div>
      ) : null}

      <button
        type="submit"
        className="amb-form-submit"
        disabled={disabled}
      >
        {isSending ? "Anfrage wird gesendet…" : "Anfrage senden"}
      </button>

      {status.type === "success" ? (
        <button
          type="button"
          style={{
            marginTop: 12,
            background: "none",
            border: "none",
            color: "#62686d",
            textDecoration: "underline",
            cursor: "pointer",
            fontSize: 14,
          }}
          onClick={() => setStatus({ type: "idle" })}
        >
          Weitere Anfrage senden
        </button>
      ) : (
        <p style={{ marginTop: 12, fontSize: 12, color: "#666d72", lineHeight: 1.6 }}>
          Pflichtfelder sind gekennzeichnet. Der Versand erfolgt erst, wenn Resend
          und die Absenderadresse konfiguriert sind.
        </p>
      )}
    </form>
  );
}

function Field({
  label,
  htmlFor,
  error,
  children,
  required,
  optional,
  original,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: ReactNode;
  required?: boolean;
  optional?: boolean;
  original?: boolean;
}) {
  return (
    <div className={original ? "amb-form-field" : undefined}>
      <label htmlFor={htmlFor}>
        {label}
        {required ? (
          <span aria-hidden> *</span>
        ) : null}
        {optional ? <span> (optional)</span> : null}
      </label>
      {children}
      {error ? (
        <p className="amb-form-error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}