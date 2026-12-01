import Link from "next/link";
import { siteConfig, siteSocial } from "@/data/site";
import { footerNavigation } from "@/data/navigation";

const mapsEmbedSrc =
  "https://www.google.com/maps?q=Lilli-Marx-Stra%C3%9Fe%2010%2C%2040597%20D%C3%BCsseldorf&output=embed";

export function Footer() {
  return (
    <footer className="wp-block-template-part">
      <footer>
        <div>
          <p>
            <strong>{siteConfig.name}</strong>
          </p>
          <p>
            Professionelle Boden- und Fliesenarbeiten in Düsseldorf und Umgebung.
          </p>
          <p>
            Lilli-Marx-Straße 10
            <br />
            40597 Düsseldorf
          </p>
          <p>
            <a href="tel:+4917661877792">0176 61877792</a>
            <br />
            <a href={`mailto:${siteConfig.contact.email}`}>
              {siteConfig.contact.email}
            </a>
          </p>
          <p>
            {footerNavigation.map((item, i) => (
              <span key={item.href}>
                {i > 0 ? " · " : null}
                <Link href={item.href}>{item.label}</Link>
              </span>
            ))}
          </p>
          <p style={{ margin: "18px 0" }}>
            <a
              href={siteSocial.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="AM Bodenleger auf TikTok"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 9,
                color: "#fff",
                textDecoration: "none",
                fontWeight: 700,
              }}
            >
              <span
                style={{
                  width: 32,
                  height: 32,
                  border: "1px solid #4a4f54",
                  borderRadius: "50%",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 17,
                  fontWeight: 900,
                }}
              >
                ♪
              </span>
              TikTok
            </a>
          </p>
          <div
            style={{
              margin: "24px 0 20px",
              border: "1px solid #353a3f",
              background: "#17191b",
              padding: 7,
              overflow: "hidden",
            }}
          >
            <iframe
              title="AM Bodenleger – Lilli-Marx-Straße 10, 40597 Düsseldorf"
              src={mapsEmbedSrc}
              width="100%"
              height={280}
              style={{ border: 0, display: "block" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <p style={{ color: "#8f949a" }}>
            © AM Bodenleger · Qualität, Präzision und saubere Arbeit.
          </p>
        </div>
      </footer>
    </footer>
  );
}