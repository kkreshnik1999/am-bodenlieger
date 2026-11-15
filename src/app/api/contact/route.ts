import { NextResponse } from "next/server";
import { isEmailDeliveryConfigured, sendContactEmails } from "@/lib/email/send";
import { checkRateLimit } from "@/lib/rate-limit";
import { contactApiSchema } from "@/lib/validations";

const MAX_BODY_BYTES = 32_768; // 32 KB is enough for contact payloads

function getClientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }

  return request.headers.get("x-real-ip") || "unknown";
}

function jsonError(
  status: number,
  code: string,
  message: string,
  extra?: Record<string, unknown>,
  headers?: HeadersInit,
) {
  return NextResponse.json(
    {
      status: "error",
      code,
      message,
      ...extra,
    },
    { status, headers },
  );
}

export async function POST(request: Request) {
  const rate = checkRateLimit(`contact:${getClientKey(request)}`, {
    limit: 5,
    windowMs: 15 * 60 * 1000,
  });

  if (!rate.success) {
    return jsonError(
      429,
      "rate_limited",
      "Zu viele Anfragen. Bitte warten Sie einige Minuten und versuchen Sie es erneut.",
      undefined,
      {
        "Retry-After": String(rate.retryAfterSeconds),
      },
    );
  }

  const contentType = request.headers.get("content-type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return jsonError(
      415,
      "unsupported_media_type",
      "Ungültiger Anfrageinhalt.",
    );
  }

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > MAX_BODY_BYTES) {
    return jsonError(413, "payload_too_large", "Die Anfrage ist zu groß.");
  }

  let rawBody: string;

  try {
    rawBody = await request.text();
  } catch {
    return jsonError(
      400,
      "invalid_body",
      "Die Anfrage konnte nicht gelesen werden.",
    );
  }

  if (rawBody.length > MAX_BODY_BYTES) {
    return jsonError(413, "payload_too_large", "Die Anfrage ist zu groß.");
  }

  let json: unknown;

  try {
    json = JSON.parse(rawBody) as unknown;
  } catch {
    return jsonError(
      400,
      "invalid_json",
      "Die Anfrage konnte nicht gelesen werden.",
    );
  }

  const parsed = contactApiSchema.safeParse(json);

  if (!parsed.success) {
    // Only expose field-level messages from our Zod schemas (German, safe).
    return jsonError(400, "validation_error", "Bitte prüfen Sie Ihre Angaben.", {
      fieldErrors: parsed.error.flatten().fieldErrors,
    });
  }

  // Honeypot: silently accept bots without sending mail.
  if (parsed.data.website && parsed.data.website.length > 0) {
    return NextResponse.json({
      status: "success",
      delivered: false,
      message:
        "Vielen Dank für Ihre Anfrage. Wir melden uns schnellstmöglich bei Ihnen.",
    });
  }

  const payload = {
    firstName: parsed.data.firstName,
    lastName: parsed.data.lastName,
    email: parsed.data.email,
    phone: parsed.data.phone || "",
    service: parsed.data.service,
    projectType: parsed.data.projectType,
    timeline: parsed.data.timeline,
    postalCode: parsed.data.postalCode || "",
    message: parsed.data.message,
  };

  if (!isEmailDeliveryConfigured()) {
    return jsonError(
      503,
      "not_configured",
      "Ihre Angaben sind gültig, aber der E-Mail-Versand ist noch nicht konfiguriert. Bitte versuchen Sie es später erneut oder nutzen Sie die Kontaktdaten auf dieser Seite.",
    );
  }

  const delivery = await sendContactEmails(payload);

  if (delivery.status === "not_configured") {
    return jsonError(
      503,
      "not_configured",
      "Ihre Angaben sind gültig, aber der E-Mail-Versand ist noch nicht konfiguriert. Bitte versuchen Sie es später erneut oder nutzen Sie die Kontaktdaten auf dieser Seite.",
    );
  }

  if (delivery.status === "failed") {
    return jsonError(
      502,
      "delivery_failed",
      "Die Anfrage konnte derzeit nicht zugestellt werden. Bitte versuchen Sie es später erneut oder nutzen Sie die Kontaktdaten auf dieser Seite.",
    );
  }

  return NextResponse.json({
    status: "success",
    delivered: true,
    message:
      "Vielen Dank für Ihre Anfrage. Wir haben Ihre Nachricht erhalten und melden uns schnellstmöglich bei Ihnen.",
  });
}

export function GET() {
  return jsonError(405, "method_not_allowed", "Methode nicht erlaubt.");
}
