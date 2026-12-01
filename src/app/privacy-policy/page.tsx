import { siteConfig } from "@/data/site";

export default function PrivacyPolicyPage() {
  return (
    <section className="amb-privacy">
      <div className="amb-privacy-inner">
        <p
          style={{
            letterSpacing: ".14em",
            textTransform: "uppercase",
            color: "#8ea7bb",
            fontSize: 13,
          }}
        >
          AM Bodenleger · Datenschutz
        </p>
        <h1>Datenschutzerklärung</h1>
        <p className="intro">
          Der Schutz Ihrer persönlichen Daten ist uns wichtig. Nachfolgend
          informieren wir Sie darüber, welche personenbezogenen Daten beim Besuch
          unserer Website und bei einer Kontaktaufnahme verarbeitet werden können.
        </p>
        <div className="box">
          <strong>Verantwortlicher</strong>
          <p>
            {siteConfig.name}
            <br />
            Lilli-Marx-Straße 10
            <br />
            40597 Düsseldorf
            <br />
            Telefon: 0176 61877792
            <br />
            E-Mail: {siteConfig.contact.email}
          </p>
        </div>
        <h2>1. Allgemeine Hinweise</h2>
        <p>
          Personenbezogene Daten sind Informationen, mit denen eine Person direkt
          oder indirekt identifiziert werden kann. Wir verarbeiten personenbezogene
          Daten nur, soweit dies für den Betrieb dieser Website, die Bearbeitung von
          Anfragen oder zur Erfüllung gesetzlicher Pflichten erforderlich ist.
        </p>
        <h2>2. Hosting und Server-Logfiles</h2>
        <p>
          Beim Aufruf dieser Website können technisch notwendige Daten durch den
          Webserver verarbeitet werden. Dazu können insbesondere IP-Adresse, Datum
          und Uhrzeit des Zugriffs, aufgerufene Seite, Browsertyp, Betriebssystem
          und Referrer-URL gehören. Die Verarbeitung dient insbesondere der
          sicheren und stabilen Bereitstellung der Website.
        </p>
        <h2>3. Kontaktaufnahme</h2>
        <p>
          Wenn Sie uns per Telefon, E-Mail oder über ein Kontaktformular
          kontaktieren, verarbeiten wir die von Ihnen übermittelten Angaben zur
          Bearbeitung Ihrer Anfrage und für mögliche Anschlussfragen. Dazu können
          Name, Kontaktdaten, Angaben zum gewünschten Projekt und der Inhalt Ihrer
          Nachricht gehören.
        </p>
        <h2>4. Anfrage- und Kontaktformulare</h2>
        <p>
          Auf unserer Website können Formulare eingesetzt werden, über die Sie eine
          Anfrage zu Boden-, Fliesen- oder Renovierungsarbeiten senden können.
          Pflichtangaben werden nur erhoben, soweit sie zur Bearbeitung der
          Anfrage erforderlich sind. Übermitteln Sie bitte keine sensiblen
          personenbezogenen Informationen, die für Ihre Anfrage nicht notwendig
          sind.
        </p>
        <h2>5. Cookies und technisch notwendige Speicherung</h2>
        <p>
          Unsere Website kann Cookies oder vergleichbare Technologien verwenden.
          Technisch notwendige Cookies dienen beispielsweise der korrekten
          Funktion und Sicherheit der Website. Soweit für nicht notwendige
          Technologien eine Einwilligung erforderlich ist, erfolgt deren Einsatz
          grundsätzlich erst auf Grundlage einer entsprechenden Einwilligung.
        </p>
        <h2>6. Reichweitenmessung und externe Dienste</h2>
        <p>
          Auf der Website können Analyse-, Sicherheits-, Formular- oder andere
          technische Dienste eingesetzt werden. Welche Daten dabei konkret
          verarbeitet werden, hängt von der jeweiligen Konfiguration ab. Soweit
          gesetzlich erforderlich, werden externe Dienste nur nach vorheriger
          Einwilligung geladen.
        </p>
        <h2>7. Eingebundene Inhalte und Links</h2>
        <p>
          Unsere Seiten können Links zu externen Websites oder eingebundene Inhalte
          enthalten. Beim Aufruf externer Angebote gelten die
          Datenschutzbestimmungen des jeweiligen Anbieters. Wir achten darauf,
          externe Inhalte nur dort einzusetzen, wo sie für die Website sinnvoll
          sind.
        </p>
        <h2>8. Speicherdauer</h2>
        <p>
          Personenbezogene Daten werden grundsätzlich nur so lange gespeichert,
          wie dies für den jeweiligen Zweck erforderlich ist oder gesetzliche
          Aufbewahrungspflichten bestehen. Entfällt der Zweck und besteht keine
          gesetzliche Pflicht zur weiteren Speicherung, werden die Daten gelöscht.
        </p>
        <h2>9. Ihre Rechte</h2>
        <p>
          Nach Maßgabe der Datenschutz-Grundverordnung können Ihnen insbesondere
          Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung der
          Verarbeitung, Datenübertragbarkeit sowie Widerspruch gegen bestimmte
          Verarbeitungen zustehen. Eine erteilte Einwilligung kann grundsätzlich
          mit Wirkung für die Zukunft widerrufen werden.
        </p>
        <h2>10. Beschwerderecht</h2>
        <p>
          Sie haben das Recht, sich bei einer zuständigen Datenschutz-
          Aufsichtsbehörde über die Verarbeitung Ihrer personenbezogenen Daten zu
          beschweren.
        </p>
        <h2>11. Sicherheit</h2>
        <p>
          Wir treffen angemessene technische und organisatorische Maßnahmen, um
          personenbezogene Daten vor Verlust, unbefugtem Zugriff und Missbrauch zu
          schützen. Bitte beachten Sie, dass eine Datenübertragung im Internet
          trotz Sicherheitsmaßnahmen nie vollständig risikofrei ist.
        </p>
        <h2>12. Änderungen dieser Datenschutzerklärung</h2>
        <p>
          Wir können diese Datenschutzerklärung anpassen, wenn sich unsere
          Website, eingesetzte Dienste oder rechtliche Anforderungen ändern. Es
          gilt die jeweils auf dieser Website veröffentlichte Fassung.
        </p>
        <div className="box">
          <strong>Fragen zum Datenschutz?</strong>
          <p>
            Sie können uns unter{" "}
            <a href={`mailto:${siteConfig.contact.email}`}>
              {siteConfig.contact.email}
            </a>{" "}
            oder telefonisch unter <a href="tel:+4917661877792">0176 61877792</a>{" "}
            kontaktieren.
          </p>
        </div>
      </div>
    </section>
  );
}