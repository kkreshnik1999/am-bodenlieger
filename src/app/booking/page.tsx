import Link from "next/link";
import { siteConfig } from "@/data/site";

export default function BookingPage() {
  return (
    <div className="amb-book-page">
      <section className="amb-book-hero">
        <div className="amb-book-inner">
          <div className="amb-kicker">Anfrage &amp; Termin</div>
          <h1>Ihr Bodenprojekt beginnt mit einem Gespräch.</h1>
          <p className="amb-book-lead">
            Nutzen Sie unser Kontaktformular für Ihre Anfrage. Für ein Angebot
            helfen Angaben zu gewünschtem Belag, Raum und Umfang. Je genauer Ihre
            Angaben sind, desto leichter können wir die nächsten Schritte mit Ihnen
            abstimmen.
          </p>
          <Link className="amb-book-cta" href="/contact/">
            Kontaktformular öffnen
          </Link>
        </div>
      </section>

      <section className="amb-process">
        <div className="amb-section-inner">
          <div className="amb-process-head">
            <div>
              <div className="amb-kicker" style={{ color: "#6b7176" }}>
                So läuft die Anfrage
              </div>
              <h2>Klarer Ablauf. Kein Rätsel.</h2>
            </div>
            <p className="amb-process-note">
              Von der ersten Nachricht bis zur Planung bleiben die nächsten
              Schritte einfach und verständlich.
            </p>
          </div>
          <div className="amb-process-track">
            <article className="amb-step">
              <div className="amb-step-num">01</div>
              <div className="amb-step-tag">Erster Schritt</div>
              <h3>Anfrage</h3>
              <p>
                Beschreiben Sie kurz Ihr Vorhaben, die gewünschte Leistung und den
                Raum. Fotos helfen uns bei der ersten Einschätzung.
              </p>
            </article>
            <article className="amb-step">
              <div className="amb-step-num">02</div>
              <div className="amb-step-tag">Nächster Schritt</div>
              <h3>Rückmeldung</h3>
              <p>
                Wir besprechen mit Ihnen die offenen Punkte, klären den Umfang und
                stimmen die sinnvollsten nächsten Schritte ab.
              </p>
            </article>
            <article className="amb-step">
              <div className="amb-step-num">03</div>
              <div className="amb-step-tag">Dann geht es los</div>
              <h3>Planung</h3>
              <p>
                Untergrund, Material, Ausführung und Termin werden passend zu Ihrem
                Projekt vorbereitet und abgestimmt.
              </p>
            </article>
          </div>
          <div className="amb-swipe">
            <span>Auf Mobilgerät</span>
          </div>
        </div>
      </section>

      <section className="amb-focus">
        <div className="amb-section-inner">
          <div className="amb-kicker">Worum es gehen kann</div>
          <div className="amb-focus-grid" style={{ marginTop: 24 }}>
            <Link href="/services/" className="amb-focus-card" style={{ textDecoration: "none" }}>
              <small>01 · Boden</small>
              <h3>Bodenarbeiten</h3>
              <p>
                Parkett, Laminat, Vinyl, Designboden, Teppich, PVC sowie
                Vorbereitung und Renovierung.
              </p>
            </Link>
            <Link href="/services/" className="amb-focus-card" style={{ textDecoration: "none" }}>
              <small>02 · Fliesen</small>
              <h3>Fliesenarbeiten</h3>
              <p>
                Fliesen für Bad, Küche, Terrasse und weitere Flächen – sauber
                geplant und passend zum Raum.
              </p>
            </Link>
          </div>
        </div>
      </section>

      <section className="amb-contact-book">
        <div className="amb-section-inner">
          <div className="amb-contact-grid">
            <div>
              <div className="amb-kicker" style={{ color: "#6b7176" }}>
                Direkter Kontakt
              </div>
              <h2>Sie können uns direkt erreichen.</h2>
              <p>
                Sie möchten zuerst kurz sprechen oder einen möglichen Termin
                abstimmen? Schreiben Sie uns oder rufen Sie direkt an.
              </p>
            </div>
            <div className="amb-contact-card">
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
          </div>
        </div>
      </section>

      <section className="amb-final">
        <div className="amb-section-inner">
          <div className="amb-kicker" style={{ justifyContent: "center", color: "#b8bdc1" }}>
            Nächster Schritt
          </div>
          <h2>Wunschtermin anfragen</h2>
          <p>
            Schreiben Sie uns Ihren gewünschten Termin und kurz, was bei Ihnen
            gemacht werden soll. Wir melden uns anschließend persönlich bei Ihnen.
          </p>
          <Link className="amb-book-cta" href="/contact/">
            Terminanfrage senden
          </Link>
        </div>
      </section>
    </div>
  );
}