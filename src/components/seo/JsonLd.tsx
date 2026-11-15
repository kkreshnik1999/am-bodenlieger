type JsonLdProps = {
  data: Record<string, unknown> | Record<string, unknown>[];
};

/** Serialize JSON-LD safely (escape `<` to reduce XSS risk). */
export function JsonLd({ data }: JsonLdProps) {
  const serialized = JSON.stringify(data).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serialized }}
    />
  );
}
