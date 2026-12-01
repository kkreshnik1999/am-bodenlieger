import { siteConfig } from "@/data/site";

export default function ImpressumPage() {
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
          AM Bodenleger · Impressum
        </p>
        <h1>Impressum</h1>
        <div className="box">
          <strong>Angaben gemäß § 5 TMG</strong>
          <p>
            {siteConfig.name}
            <br />
            Lilli-Marx-Straße 10
            <br />
            40597 Düsseldorf
          </p>
        </div>
        <h2>Kontakt</h2>
        <p>
          Telefon: <a href="tel:+4917661877792">0176 61877792</a>
          <br />
          E-Mail:{" "}
          <a href={`mailto:${siteConfig.contact.email}`}>
            {siteConfig.contact.email}
          </a>
        </p>
        <h2>Verantwortlich für den Inhalt</h2>
        <p>{siteConfig.name}</p>
      </div>
    </section>
  );
}