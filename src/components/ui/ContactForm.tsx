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
import { cn } from "@/lib/utils";
import { Button } from "./Button";

type FormStatus =
  | { type: "idle" }
  | { type: "success"; message: string }
  | { type: "error"; message: string };

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>({ type: "idle" });
  const [isSending, setIsSending] = useState(false);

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

  return (
    <form
      onSubmit={onSubmit}
      className="relative space-y-6"
      noValidate
      autoComplete="on"
    >
      {/* Honeypot — hidden from users, visible to bots */}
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

      <div className="grid gap-6 sm:grid-cols-2">
        <Field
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
            className={fieldClassName(Boolean(errors.firstName))}
            {...register("firstName")}
          />
        </Field>

        <Field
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
            className={fieldClassName(Boolean(errors.lastName))}
            {...register("lastName")}
          />
        </Field>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field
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
            className={fieldClassName(Boolean(errors.email))}
            {...register("email")}
          />
        </Field>

        <Field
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
            className={fieldClassName(Boolean(errors.phone))}
            {...register("phone")}
          />
        </Field>
      </div>

      <Field
        label="Gewünschte Leistung"
        required
        error={errors.service?.message}
        htmlFor="contact-service"
      >
        <select
          id="contact-service"
          disabled={disabled}
          className={fieldClassName(Boolean(errors.service))}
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

      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          label="Projektart"
          required
          error={errors.projectType?.message}
          htmlFor="contact-project-type"
        >
          <select
            id="contact-project-type"
            disabled={disabled}
            className={fieldClassName(Boolean(errors.projectType))}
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
          label="Gewünschter Zeitraum"
          required
          error={errors.timeline?.message}
          htmlFor="contact-timeline"
        >
          <select
            id="contact-timeline"
            disabled={disabled}
            className={fieldClassName(Boolean(errors.timeline))}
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
            className={fieldClassName(Boolean(errors.postalCode))}
            {...register("postalCode")}
          />
      </Field>

      <Field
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
          className={cn(
            fieldClassName(Boolean(errors.message)),
            "max-w-full resize-y",
          )}
          placeholder="Raum, gewünschter Belag, Zeitraum oder besondere Anforderungen…"
          {...register("message")}
        />
      </Field>

      <div>
        <label className="flex items-start gap-3 text-sm leading-relaxed text-text-muted">
          <input
            type="checkbox"
            disabled={disabled}
            className="mt-1 h-4 w-4 rounded-sm border-dark/20 text-wood accent-wood"
            {...register("privacy")}
          />
          <span>
            Ich habe die{" "}
            <Link
              href="/datenschutz"
              className="underline decoration-dark/20 underline-offset-2 transition-colors hover:text-dark hover:decoration-dark/40"
            >
              Datenschutzerklärung
            </Link>{" "}
            und das{" "}
            <Link
              href="/impressum"
              className="underline decoration-dark/20 underline-offset-2 transition-colors hover:text-dark hover:decoration-dark/40"
            >
              Impressum
            </Link>{" "}
            zur Kenntnis genommen und stimme der Verarbeitung meiner Angaben zur
            Bearbeitung der Anfrage zu.
          </span>
        </label>
        {errors.privacy?.message ? (
          <p className="mt-2 text-sm text-red-700" role="alert">
            {errors.privacy.message}
          </p>
        ) : null}
      </div>

      {status.type === "success" ? (
        <div
          className="border border-wood/30 bg-beige/25 px-4 py-3 text-sm leading-relaxed text-dark"
          role="status"
        >
          {status.message}
        </div>
      ) : null}

      {status.type === "error" ? (
        <div
          className="border border-red-300 bg-red-50 px-4 py-3 text-sm leading-relaxed text-red-800"
          role="alert"
        >
          {status.message}
        </div>
      ) : null}

      <Button type="submit" size="lg" disabled={disabled} withArrow>
        {isSending ? "Anfrage wird gesendet…" : "Anfrage senden"}
      </Button>

      {status.type === "success" ? (
        <button
          type="button"
          className="text-sm text-text-muted underline underline-offset-2 transition-colors hover:text-dark"
          onClick={() => setStatus({ type: "idle" })}
        >
          Weitere Anfrage senden
        </button>
      ) : (
        <p className="text-xs leading-relaxed text-text-muted">
          Pflichtfelder sind gekennzeichnet. Der Versand erfolgt erst, wenn
          Resend und die Absenderadresse konfiguriert sind.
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
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: ReactNode;
  required?: boolean;
  optional?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-2 block text-sm font-medium text-dark"
      >
        {label}
        {required ? (
          <span className="text-wood" aria-hidden>
            {" "}
            *
          </span>
        ) : null}
        {optional ? (
          <span className="ml-1 text-xs font-normal text-text-muted">
            (optional)
          </span>
        ) : null}
      </label>
      {children}
      {error ? (
        <p className="mt-2 text-sm text-red-700" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function fieldClassName(hasError: boolean) {
  return cn(
    "w-full border bg-background px-4 py-3.5 text-sm text-dark outline-none transition-colors placeholder:text-text-muted/55 focus:border-wood disabled:cursor-not-allowed disabled:opacity-60",
    hasError ? "border-red-400" : "border-dark/12",
  );
}
