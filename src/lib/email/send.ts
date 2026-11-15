import { Resend } from "resend";
import type { ContactFormValues } from "@/lib/validations";
import {
  buildBusinessInquiryEmail,
  buildCustomerConfirmationEmail,
} from "./templates";

export type EmailDeliveryResult =
  | { status: "sent"; businessId?: string; confirmationId?: string }
  | { status: "not_configured" }
  | { status: "failed" };

function getEmailConfig() {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const contactEmail = process.env.CONTACT_EMAIL?.trim();
  const fromEmail = process.env.FROM_EMAIL?.trim();

  if (!apiKey || !contactEmail || !fromEmail) {
    return null;
  }

  return { apiKey, contactEmail, fromEmail };
}

export function isEmailDeliveryConfigured(): boolean {
  return getEmailConfig() !== null;
}

/**
 * Sends business notification + optional customer confirmation via Resend.
 * Returns `not_configured` when secrets are missing — never pretends success.
 * Vendor/error details stay server-side and are never returned to clients.
 */
export async function sendContactEmails(
  data: Omit<ContactFormValues, "privacy" | "website">,
): Promise<EmailDeliveryResult> {
  const config = getEmailConfig();

  if (!config) {
    return { status: "not_configured" };
  }

  const resend = new Resend(config.apiKey);
  const business = buildBusinessInquiryEmail(data);
  const confirmation = buildCustomerConfirmationEmail(data);

  try {
    const businessResult = await resend.emails.send({
      from: config.fromEmail,
      to: config.contactEmail,
      replyTo: data.email,
      subject: business.subject,
      html: business.html,
      text: business.text,
    });

    if (businessResult.error) {
      return { status: "failed" };
    }

    const confirmationResult = await resend.emails.send({
      from: config.fromEmail,
      to: data.email,
      subject: confirmation.subject,
      html: confirmation.html,
      text: confirmation.text,
    });

    if (confirmationResult.error) {
      // Business mail already sent — treat as partial success for the inquiry.
      return {
        status: "sent",
        businessId: businessResult.data?.id,
        confirmationId: undefined,
      };
    }

    return {
      status: "sent",
      businessId: businessResult.data?.id,
      confirmationId: confirmationResult.data?.id,
    };
  } catch {
    return { status: "failed" };
  }
}
