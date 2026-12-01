import Link from "next/link";

export default function NotFound() {
  return (
    <section className="amb-section" style={{ textAlign: "center", padding: "120px 24px" }}>
      <div className="amb-wrap">
        <div className="amb-eyebrow">404</div>
        <h1>Seite nicht gefunden</h1>
        <p style={{ maxWidth: 480, margin: "16px auto", color: "#bfc2c6" }}>
          Die angeforderte Seite existiert nicht oder wurde verschoben.
        </p>
        <p style={{ marginTop: 24 }}>
          <Link className="amb-btn amb-btn-primary" href="/">
            Zur Startseite
          </Link>
        </p>
      </div>
    </section>
  );
}