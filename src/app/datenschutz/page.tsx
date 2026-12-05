import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import {
  getConfiguredAddress,
  getConfiguredEmail,
  getConfiguredLegalValue,
  getConfiguredPhone,
} from "@/lib/contact";
import { Container } from "@/components/ui/Container";
import {
  LegalPending,
  LegalSection,
  LegalSubheading,
} from "@/components/ui/LegalBlock";
import { PageIntro } from "@/components/ui/PageIntro";
import { Section } from "@/components/ui/Section";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Datenschutz",
  description: `Datenschutzerklärung von ${siteConfig.name} – Informationen zur Verarbeitung personenbezogener Daten gemäß DSGVO.`,
  path: "/datenschutz",
});

export default function DatenschutzPage() {
  const address = getConfiguredAddress();
  const phone = getConfiguredPhone();
  const email = getConfiguredEmail();
  const ownerName = getConfiguredLegalValue(siteConfig.legal.ownerName);

  return (
    <>
      <PageIntro
        eyebrow="Rechtliches"
        title="Datenschutz"
        description="Informationen zur Verarbeitung personenbezogener Daten gemäß Art. 13 und 14 DSGVO."
      />
      <Section>
        <Container narrow className="space-y-0">
          <LegalSection title="1. Verantwortlicher">
            <p>
              Verantwortlicher im Sinne der Datenschutz-Grundverordnung (DSGVO)
              ist:
            </p>
            <p className="text-dark">{siteConfig.legalName}</p>
            {ownerName ? <p>Vertreten durch: {ownerName}</p> : null}
            <p>
              {address ?? (
                <LegalPending>Anschrift wird ergänzt</LegalPending>
              )}
            </p>
            <p>
              Telefon:{" "}
              {phone ?? <LegalPending>wird ergänzt</LegalPending>}
            </p>
            <p>
              E-Mail:{" "}
              {email ? (
                <a
                  href={`mailto:${email}`}
                  className="text-dark underline decoration-dark/20 underline-offset-4 transition-colors hover:decoration-dark/50"
                >
                  {email}
                </a>
              ) : (
                <LegalPending>wird ergänzt</LegalPending>
              )}
            </p>
            <p>
              Weitere Angaben finden Sie im{" "}
              <Link
                href="/impressum"
                className="text-dark underline decoration-dark/20 underline-offset-4 transition-colors hover:decoration-dark/50"
              >
                Impressum
              </Link>
              .
            </p>
          </LegalSection>

          <LegalSection title="2. Übersicht der Verarbeitungen">
            <p>
              Wir verarbeiten personenbezogene Daten nur, soweit dies für
              Betrieb der Website, Beantwortung von Anfragen und – sofern
              konfiguriert – den E-Mail-Versand erforderlich ist.
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>Bereitstellung der Website und Server-Logfiles</li>
              <li>Kontakt- und Projektanfragen über das Formular</li>
              <li>E-Mail-Kommunikation (inkl. Bestätigungsmail)</li>
              <li>Auslieferung von Bildern über CDN / Image-Optimierung</li>
            </ul>
            <p>
              Es werden derzeit keine Tracking-, Marketing- oder
              Analyse-Cookies eingesetzt.
            </p>
          </LegalSection>

          <LegalSection title="3. Hosting und Websitebetrieb">
            <p>
              Diese Website wird auf einem Server bzw. bei einem Hosting-Anbieter
              betrieben. Beim Aufruf der Seiten werden technisch notwendige
              Verbindungsdaten verarbeitet (z.&nbsp;B. IP-Adresse, Datum und
              Uhrzeit der Anfrage, aufgerufene URL, Browser- und
              Betriebssysteminformationen, Referrer).
            </p>
            <p>
              <strong className="font-medium text-dark">Rechtsgrundlage:</strong>{" "}
              Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einem
              sicheren und stabilen Betrieb der Website).
            </p>
            <p>
              Die Speicherdauer richtet sich nach den technischen Erfordernissen
              und gesetzlichen Aufbewahrungsfristen; Server-Logfiles werden in
              der Regel nur kurzzeitig vorgehalten, soweit keine
              sicherheitsrelevanten Gründe eine längere Speicherung erfordern.
            </p>
          </LegalSection>

          <LegalSection title="4. Kontaktformular und Anfragen">
            <p>
              Wenn Sie uns über das Kontaktformular auf{" "}
              <Link
                href="/kontakt"
                className="text-dark underline decoration-dark/20 underline-offset-4 transition-colors hover:decoration-dark/50"
              >
                /kontakt
              </Link>{" "}
              eine Anfrage senden, verarbeiten wir die von Ihnen angegebenen
              Daten, insbesondere:
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>Vor- und Nachname</li>
              <li>E-Mail-Adresse</li>
              <li>Telefonnummer (optional)</li>
              <li>Gewünschte Leistung, Projektart und Zeitraum</li>
              <li>Postleitzahl (optional)</li>
              <li>Nachrichteninhalt</li>
              <li>Einwilligung zur Datenverarbeitung (Checkbox)</li>
            </ul>
            <p>
              Die Daten werden ausschließlich zur Bearbeitung Ihrer Anfrage und
              zur anschließenden Kommunikation verwendet.
            </p>
            <p>
              <strong className="font-medium text-dark">Rechtsgrundlage:</strong>{" "}
              Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Maßnahmen) sowie Art. 6
              Abs. 1 lit. a DSGVO (Einwilligung über die Checkbox), soweit
              erforderlich.
            </p>
            <p>
              Die Speicherung erfolgt so lange, wie es für die Bearbeitung der
              Anfrage erforderlich ist bzw. gesetzliche Aufbewahrungspflichten
              bestehen. Danach werden die Daten gelöscht oder eingeschränkt
              verarbeitet.
            </p>
            <LegalSubheading>Spam-Schutz</LegalSubheading>
            <p>
              Zum Schutz vor Missbrauch setzen wir serverseitige Validierung,
              eine Ratenbegrenzung sowie ein Honeypot-Feld ein. Dabei werden
              keine Tracking-Profile erstellt.
            </p>
          </LegalSection>

          <LegalSection title="5. E-Mail-Versand (Resend)">
            <p>
              Für den Versand von Anfrage- und Bestätigungs-E-Mails kann der
              Dienst Resend (Resend, Inc., USA) eingesetzt werden, sobald die
              entsprechenden Zugangsdaten konfiguriert sind. Dabei werden die
              für den Versand erforderlichen Daten (insbesondere Name,
              E-Mail-Adresse und Nachrichteninhalt) an den Dienstleister
              übermittelt.
            </p>
            <p>
              <strong className="font-medium text-dark">Rechtsgrundlage:</strong>{" "}
              Art. 6 Abs. 1 lit. b und lit. f DSGVO. Soweit eine Übermittlung in
              ein Drittland erfolgt, geschieht dies auf Grundlage geeigneter
              Garantien (z.&nbsp;B. Standardvertragsklauseln), soweit
              anwendbar.
            </p>
            <p>
              Ist der E-Mail-Versand nicht konfiguriert, werden Formulareingaben
              nicht zugestellt; es findet in diesem Fall kein Versand über
              Resend statt.
            </p>
          </LegalSection>

          <LegalSection title="6. Bilder und Inhalte Dritter">
            <p>
              Zur Darstellung der Website können Bilder über
              Bildoptimierungsfunktionen (Next.js Image) und gegebenenfalls
              externe Bildquellen (z.&nbsp;B. Unsplash) ausgeliefert werden. Dabei
              kann eine technische Verbindung zum jeweiligen Server
              hergestellt werden.
            </p>
            <p>
              <strong className="font-medium text-dark">Rechtsgrundlage:</strong>{" "}
              Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einer
              performanten und ansprechenden Darstellung).
            </p>
          </LegalSection>

          <LegalSection title="7. Cookies und lokale Speicherung">
            <p>
              Wir setzen keine nicht erforderlichen Tracking-Cookies ein. Es
              können technisch notwendige Speichermechanismen des Browsers
              verwendet werden (z.&nbsp;B. Session- oder Preference-Werte für die
              Seitennutzung), soweit dies für den Betrieb erforderlich ist.
            </p>
            <p>
              Sie können Ihren Browser so einstellen, dass Cookies generell
              abgelehnt oder gelöscht werden. Dadurch können einzelne Funktionen
              der Website eingeschränkt sein.
            </p>
          </LegalSection>

          <LegalSection title="8. Ihre Rechte">
            <p>Sie haben nach der DSGVO unter den gesetzlichen Voraussetzungen insbesondere folgende Rechte:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>Auskunft (Art. 15 DSGVO)</li>
              <li>Berichtigung (Art. 16 DSGVO)</li>
              <li>Löschung (Art. 17 DSGVO)</li>
              <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
              <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
              <li>Widerspruch gegen Verarbeitungen (Art. 21 DSGVO)</li>
              <li>
                Widerruf erteilter Einwilligungen mit Wirkung für die Zukunft
                (Art. 7 Abs. 3 DSGVO)
              </li>
            </ul>
            <p>
              Zur Ausübung Ihrer Rechte wenden Sie sich bitte an die oben
              genannten Kontaktdaten.
            </p>
          </LegalSection>

          <LegalSection title="9. Beschwerderecht">
            <p>
              Sie haben das Recht, sich bei einer Datenschutz-Aufsichtsbehörde
              über die Verarbeitung Ihrer personenbezogenen Daten zu
              beschweren. Zuständig ist in der Regel die Aufsichtsbehörde Ihres
              Wohnsitzes bzw. des Sitzes des Verantwortlichen.
            </p>
          </LegalSection>

          <LegalSection title="10. Aktualität">
            <p>
              Wir behalten uns vor, diese Datenschutzerklärung anzupassen, damit
              sie stets den aktuellen rechtlichen Anforderungen entspricht oder
              um Änderungen unserer Leistungen umzusetzen. Für einen erneuten
              Besuch gilt dann die jeweils aktuelle Fassung.
            </p>
            <p>Stand: November 2026</p>
          </LegalSection>

          <p className="border-t border-border pt-10 text-sm text-text-muted sm:text-base">
            Siehe auch:{" "}
            <Link
              href="/impressum"
              className="text-dark underline decoration-dark/20 underline-offset-4 transition-colors hover:decoration-dark/50"
            >
              Impressum
            </Link>
            {" · "}
            <Link
              href="/kontakt"
              className="text-dark underline decoration-dark/20 underline-offset-4 transition-colors hover:decoration-dark/50"
            >
              Kontakt
            </Link>
          </p>
        </Container>
      </Section>
    </>
  );
}
