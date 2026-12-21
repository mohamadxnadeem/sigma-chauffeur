// Serialise structured data for a <script type="application/ld+json"> tag.
// Escapes "<" so text that comes from the API can never close the script tag.
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
