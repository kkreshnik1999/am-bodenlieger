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
  title: "Impressum",
  description: `Impressum und Anbieterkennzeichnung von ${siteConfig.name} gemäß den gesetzlichen Vorgaben.`,
  path: "/impressum",
});

export default function ImpressumPage() {
  const address = getConfiguredAddress();
  const phone = getConfiguredPhone();
  const email = getConfiguredEmail();
  const legalForm = getConfiguredLegalValue(siteConfig.legal.legalForm);
  const ownerName = getConfiguredLegalValue(siteConfig.legal.ownerName);
  const contentResponsible = getConfiguredLegalValue(
    siteConfig.legal.contentResponsible,
  );
  const registerCourt = getConfiguredLegalValue(siteConfig.legal.registerCourt);
  const registerNumber = getConfiguredLegalValue(
    siteConfig.legal.registerNumber,
  );
  const vatId = getConfiguredLegalValue(siteConfig.legal.vatId);

  return (
    <>
      <PageIntro
        eyebrow="Rechtliches"
        title="Impressum"
        description="Angaben gemäß § 5 DDG (Digitale-Dienste-Gesetz) und § 18 Abs. 2 MStV."
      />
      <Section>
        <Container narrow className="space-y-0">
          <LegalSection title="Anbieter">
            <p className="text-dark">{siteConfig.legalName}</p>
            {legalForm ? <p>Rechtsform: {legalForm}</p> : null}
            <p>
              {address ?? (
                <LegalPending>Anschrift wird ergänzt</LegalPending>
              )}
            </p>
            {ownerName ? <p>Vertreten durch: {ownerName}</p> : null}
          </LegalSection>

          <LegalSection title="Kontakt">
            <p>
              Telefon:{" "}
              {phone ? (
                <a
                  href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                  className="text-dark underline decoration-dark/20 underline-offset-4 transition-colors hover:decoration-dark/50"
                >
                  {phone}
                </a>
              ) : (
                <LegalPending>wird ergänzt</LegalPending>
              )}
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
              Kontaktformular:{" "}
              <Link
                href="/kontakt"
                className="text-dark underline decoration-dark/20 underline-offset-4 transition-colors hover:decoration-dark/50"
              >
                /kontakt
              </Link>
            </p>
          </LegalSection>

          <LegalSection title="Registereintrag">
            {registerCourt || registerNumber ? (
              <>
                {registerCourt ? <p>Registergericht: {registerCourt}</p> : null}
                {registerNumber ? (
                  <p>Registernummer: {registerNumber}</p>
                ) : null}
              </>
            ) : (
              <p>
                <LegalPending>
                  Angaben zum Handelsregister werden ergänzt, sofern eine
                  Eintragungspflicht besteht.
                </LegalPending>
              </p>
            )}
          </LegalSection>

          <LegalSection title="Umsatzsteuer">
            {vatId ? (
              <p>Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: {vatId}</p>
            ) : (
              <p>
                <LegalPending>
                  USt-IdNr. wird ergänzt, sofern vorhanden bzw. erforderlich.
                </LegalPending>
              </p>
            )}
          </LegalSection>

          <LegalSection title="Verantwortlich für den Inhalt">
            <p>
              Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV:
            </p>
            <p className="text-dark">
              {contentResponsible ?? ownerName ?? siteConfig.legalName}
            </p>
            <p>
              {address ?? (
                <LegalPending>Anschrift wird ergänzt</LegalPending>
              )}
            </p>
          </LegalSection>

          <LegalSection title="EU-Streitschlichtung">
            <p>
              Die Europäische Kommission stellt eine Plattform zur
              Online-Streitbeilegung (OS) bereit:{" "}
              <a
                href="https://ec.europa.eu/consumers/odr/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-dark underline decoration-dark/20 underline-offset-4 transition-colors hover:decoration-dark/50"
              >
                https://ec.europa.eu/consumers/odr/
              </a>
              .
            </p>
            <p>
              Unsere E-Mail-Adresse finden Sie oben im Impressum. Wir sind nicht
              verpflichtet und nicht bereit, an Streitbeilegungsverfahren vor
              einer Verbraucherschlichtungsstelle teilzunehmen.
            </p>
          </LegalSection>

          <LegalSection title="Haftung für Inhalte">
            <p>
              Als Diensteanbieter sind wir gemäß § 7 Abs. 1 DDG für eigene
              Inhalte auf diesen Seiten nach den allgemeinen Gesetzen
              verantwortlich. Nach §§ 8 bis 10 DDG sind wir als
              Diensteanbieter jedoch nicht verpflichtet, übermittelte oder
              gespeicherte fremde Informationen zu überwachen oder nach
              Umständen zu forschen, die auf eine rechtswidrige Tätigkeit
              hinweisen.
            </p>
            <p>
              Verpflichtungen zur Entfernung oder Sperrung der Nutzung von
              Informationen nach den allgemeinen Gesetzen bleiben hiervon
              unberührt. Eine diesbezügliche Haftung ist jedoch erst ab dem
              Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich.
              Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden
              wir diese Inhalte umgehend entfernen.
            </p>
          </LegalSection>

          <LegalSection title="Haftung für Links">
            <p>
              Unser Angebot enthält gegebenenfalls Links zu externen Websites
              Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb
              können wir für diese fremden Inhalte auch keine Gewähr
              übernehmen. Für die Inhalte der verlinkten Seiten ist stets der
              jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
            </p>
            <p>
              Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf
              mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren
              zum Zeitpunkt der Verlinkung nicht erkennbar. Eine permanente
              inhaltliche Kontrolle der verlinkten Seiten ist ohne konkrete
              Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei
              Bekanntwerden von Rechtsverletzungen werden wir derartige Links
              umgehend entfernen.
            </p>
          </LegalSection>

          <LegalSection title="Urheberrecht">
            <p>
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf
              diesen Seiten unterliegen dem deutschen Urheberrecht. Die
              Vervielfältigung, Bearbeitung, Verbreitung und jede Art der
              Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der
              schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
            </p>
            <LegalSubheading>Bildnachweis</LegalSubheading>
            <p>
              Verwendete Bildmotive dienen teilweise als illustrative
              Stilbeispiele und stammen – soweit nicht anders gekennzeichnet –
              von Drittquellen (u. a. Unsplash). Echte Projektfotos von{" "}
              {siteConfig.name} werden ergänzt, sobald freigegebene Aufnahmen
              vorliegen.
            </p>
          </LegalSection>

          <p className="border-t border-border pt-10 text-sm text-text-muted sm:text-base">
            Siehe auch:{" "}
            <Link
              href="/datenschutz"
              className="text-dark underline decoration-dark/20 underline-offset-4 transition-colors hover:decoration-dark/50"
            >
              Datenschutzerklärung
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
