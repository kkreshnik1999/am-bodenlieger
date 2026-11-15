import {
  contactProjectTypeLabels,
  contactServiceLabels,
  contactTimelineLabels,
  type ContactFormValues,
} from "@/lib/validations";
import { escapeHtml, escapeMultiline } from "./escape";

type InquiryPayload = Omit<ContactFormValues, "privacy" | "website">;

function row(label: string, value: string) {
  return `
    <tr>
      <td style="padding:10px 0;border-bottom:1px solid #e8e4dc;width:38%;vertical-align:top;font-size:13px;color:#5c5e59;letter-spacing:0.04em;text-transform:uppercase;">
        ${escapeHtml(label)}
      </td>
      <td style="padding:10px 0;border-bottom:1px solid #e8e4dc;vertical-align:top;font-size:15px;color:#171918;">
        ${value}
      </td>
    </tr>
  `;
}

function shell(title: string, body: string) {
  return `<!DOCTYPE html>
<html lang="de">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(title)}</title>
  </head>
  <body style="margin:0;padding:0;background:#F8F7F3;font-family:Manrope,Arial,Helvetica,sans-serif;color:#242522;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#F8F7F3;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;background:#ffffff;border:1px solid rgba(36,37,34,0.12);">
            <tr>
              <td style="padding:28px 32px;background:#171918;color:#F8F7F3;">
                <div style="font-size:12px;letter-spacing:0.18em;text-transform:uppercase;color:#D9C7A5;">AM-Bodenleger</div>
                <div style="margin-top:10px;font-size:22px;font-weight:600;letter-spacing:-0.02em;">${escapeHtml(title)}</div>
              </td>
            </tr>
            <tr>
              <td style="padding:28px 32px;">
                ${body}
              </td>
            </tr>
            <tr>
              <td style="padding:18px 32px;border-top:1px solid rgba(36,37,34,0.12);font-size:12px;color:#5c5e59;">
                Diese Nachricht wurde über das Kontaktformular der Website gesendet.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export function buildBusinessInquiryEmail(data: InquiryPayload) {
  const body = `
    <p style="margin:0 0 20px;font-size:15px;line-height:1.6;color:#5c5e59;">
      Eine neue Projektanfrage ist über die Website eingegangen.
    </p>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
      ${row("Vorname", escapeHtml(data.firstName))}
      ${row("Nachname", escapeHtml(data.lastName))}
      ${row("E-Mail", escapeHtml(data.email))}
      ${row("Telefon", escapeHtml(data.phone || "—"))}
      ${row("Leistung", escapeHtml(contactServiceLabels[data.service]))}
      ${row("Projektart", escapeHtml(contactProjectTypeLabels[data.projectType]))}
      ${row("Zeitraum", escapeHtml(contactTimelineLabels[data.timeline]))}
      ${row("Postleitzahl", escapeHtml(data.postalCode || "—"))}
      ${row("Nachricht", escapeMultiline(data.message))}
    </table>
  `;

  return {
    subject: "Neue Projektanfrage – AM-Bodenleger",
    html: shell("Neue Projektanfrage", body),
    text: [
      "Neue Projektanfrage – AM-Bodenleger",
      "",
      `Vorname: ${data.firstName}`,
      `Nachname: ${data.lastName}`,
      `E-Mail: ${data.email}`,
      `Telefon: ${data.phone || "—"}`,
      `Leistung: ${contactServiceLabels[data.service]}`,
      `Projektart: ${contactProjectTypeLabels[data.projectType]}`,
      `Zeitraum: ${contactTimelineLabels[data.timeline]}`,
      `Postleitzahl: ${data.postalCode || "—"}`,
      "",
      "Nachricht:",
      data.message,
    ].join("\n"),
  };
}

export function buildCustomerConfirmationEmail(data: InquiryPayload) {
  const body = `
    <p style="margin:0 0 16px;font-size:16px;line-height:1.7;color:#171918;">
      Guten Tag ${escapeHtml(data.firstName)} ${escapeHtml(data.lastName)},
    </p>
    <p style="margin:0 0 16px;font-size:15px;line-height:1.7;color:#5c5e59;">
      Vielen Dank für Ihre Anfrage. Wir haben Ihre Nachricht erhalten und werden
      uns schnellstmöglich bei Ihnen melden.
    </p>
    <p style="margin:0;font-size:15px;line-height:1.7;color:#5c5e59;">
      Mit freundlichen Grüßen<br />
      AM-Bodenleger
    </p>
  `;

  return {
    subject: "Ihre Anfrage bei AM-Bodenleger",
    html: shell("Ihre Anfrage bei AM-Bodenleger", body),
    text: [
      `Guten Tag ${data.firstName} ${data.lastName},`,
      "",
      "Vielen Dank für Ihre Anfrage.",
      "Wir haben Ihre Nachricht erhalten und werden uns schnellstmöglich bei Ihnen melden.",
      "",
      "Mit freundlichen Grüßen",
      "AM-Bodenleger",
    ].join("\n"),
  };
}
