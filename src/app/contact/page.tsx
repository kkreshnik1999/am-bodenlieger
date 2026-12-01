import { ContactForm } from "@/components/ui/ContactForm";
import { siteConfig } from "@/data/site";

export default function ContactPage() {
  return (
    <div className="amb-contact-page">
      <section className="amb-contact-hero">
        <div className="amb-contact-inner">
          <div className="amb-contact-kicker">Kontakt · Düsseldorf</div>
          <h1>Sprechen wir über Ihr Projekt.</h1>
          <p className="amb-contact-lead">
            Ein neuer Boden, Fliesen oder eine Renovierung? Schicken Sie uns kurz
            die wichtigsten Informationen. Wir schauen uns Ihre Anfrage an und
            melden uns mit den nächsten sinnvollen Schritten.
          </p>
        </div>
      </section>

      <div className="amb-contact-main">
        <div className="amb-contact-grid">
          <section className="amb-contact-info">
            <div className="amb-contact-kicker">Direkter Kontakt</div>
            <h2>Persönlich statt kompliziert.</h2>
            <p>
              Sie möchten lieber direkt sprechen? Sie erreichen uns telefonisch oder
              per E-Mail. Für die erste Einschätzung helfen Fotos und ein paar
              Angaben zum Raum.
            </p>
            <div className="amb-contact-details">
              <p>
                <strong>{siteConfig.name}</strong>
                <br />
                Lilli-Marx-Straße 10
                <br />
                40597 Düsseldorf
              </p>
              <p>
                <strong>Telefon</strong>
                <br />
                <a href="tel:+4917661877792">0176 61877792</a>
              </p>
              <p>
                <strong>E-Mail</strong>
                <br />
                <a href={`mailto:${siteConfig.contact.email}`}>
                  {siteConfig.contact.email}
                </a>
              </p>
            </div>
            <div className="amb-contact-note">
              Je klarer Ihre Anfrage, desto gezielter können wir das weitere
              Vorgehen mit Ihnen abstimmen.
            </div>
          </section>

          <section>
            <div className="amb-form-head">
              <div className="amb-contact-kicker">Anfrage senden</div>
              <h2>Erzählen Sie uns von Ihrem Vorhaben.</h2>
              <p>
                Beschreiben Sie kurz Ihr Projekt und wählen Sie die gewünschte
                Leistung.
              </p>
            </div>
          </section>
        </div>
      </div>

      <div className="amb-form-zone-label">Ihre Angaben</div>
      <ContactForm variant="original" />

      <div className="amb-contact-steps">
        <div className="amb-contact-step">
          <b>01</b>
          <h3>Anfrage</h3>
          <p>Projekt, Raum und gewünschte Leistung kurz beschreiben.</p>
        </div>
        <div className="amb-contact-step">
          <b>02</b>
          <h3>Rückmeldung</h3>
          <p>Wir klären offene Punkte und besprechen die nächsten Schritte.</p>
        </div>
        <div className="amb-contact-step">
          <b>03</b>
          <h3>Termin</h3>
          <p>Das weitere Vorgehen wird passend zu Ihrem Projekt abgestimmt.</p>
        </div>
      </div>
    </div>
  );
}