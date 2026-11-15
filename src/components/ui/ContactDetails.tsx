import {
  getConfiguredAddress,
  getConfiguredEmail,
  getConfiguredHours,
  getConfiguredPhone,
  getConfiguredWhatsApp,
  hasAnyConfiguredContact,
  toTelHref,
  toWhatsAppHref,
} from "@/lib/contact";
import { Button } from "./Button";

export function ContactDetails() {
  const address = getConfiguredAddress();
  const phone = getConfiguredPhone();
  const email = getConfiguredEmail();
  const hours = getConfiguredHours();
  const whatsapp = getConfiguredWhatsApp();
  const configured = hasAnyConfiguredContact();

  return (
    <div>
      <p className="eyebrow mb-5">Erreichbarkeit</p>
      <h2 className="font-display text-[2rem] tracking-[-0.02em] text-dark sm:text-[2.35rem]">
        Wir sind für Ihr Projekt da.
      </h2>
      <p className="mt-4 text-sm leading-[1.7] text-text-muted sm:text-base">
        {configured
          ? "Nehmen Sie direkt Kontakt auf oder nutzen Sie das Formular für eine detaillierte Projektanfrage."
          : "Kontaktdaten folgen in Kürze. Nutzen Sie bis dahin bitte das Anfrageformular – wir melden uns persönlich."}
      </p>

      {configured ? (
        <ul className="mt-10 space-y-6 border-t border-border pt-8 text-sm leading-relaxed sm:text-base">
          {address ? (
            <li>
              <span className="eyebrow mb-2 block">Adresse</span>
              <span className="block text-dark">{address}</span>
            </li>
          ) : null}

          {phone ? (
            <li>
              <span className="eyebrow mb-2 block">Telefon</span>
              <a
                href={toTelHref(phone)}
                className="block text-dark transition-colors hover:text-wood"
              >
                {phone}
              </a>
            </li>
          ) : null}

          {email ? (
            <li>
              <span className="eyebrow mb-2 block">E-Mail</span>
              <a
                href={`mailto:${email}`}
                className="block text-dark transition-colors hover:text-wood"
              >
                {email}
              </a>
            </li>
          ) : null}

          {hours ? (
            <li>
              <span className="eyebrow mb-2 block">Zeiten</span>
              <span className="block text-dark">{hours}</span>
            </li>
          ) : null}
        </ul>
      ) : null}

      {(phone || email || whatsapp) && (
        <div className="mt-8 flex flex-col gap-3">
          {phone ? (
            <Button href={toTelHref(phone)} variant="outline" withArrow>
              Jetzt anrufen
            </Button>
          ) : null}
          {email ? (
            <Button href={`mailto:${email}`} variant="outline" withArrow>
              E-Mail schreiben
            </Button>
          ) : null}
          {whatsapp ? (
            <Button
              href={toWhatsAppHref(whatsapp)}
              variant="secondary"
              withArrow
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </Button>
          ) : null}
        </div>
      )}

      <div className="mt-12 border-t border-border pt-6 text-sm leading-relaxed text-text-muted">
        <p>
          Rechtliches:{" "}
          <a
            href="/impressum"
            className="text-dark underline decoration-dark/20 underline-offset-4 transition-colors hover:decoration-dark/50"
          >
            Impressum
          </a>
          {" · "}
          <a
            href="/datenschutz"
            className="text-dark underline decoration-dark/20 underline-offset-4 transition-colors hover:decoration-dark/50"
          >
            Datenschutz
          </a>
        </p>
      </div>
    </div>
  );
}
