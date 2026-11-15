/** Escape untrusted text before inserting into HTML email templates. */
export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function escapeMultiline(value: string): string {
  return escapeHtml(value).replaceAll("\n", "<br />");
}
