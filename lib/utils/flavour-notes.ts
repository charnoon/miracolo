/** Metafield keys used for the “flavour notes” line (first match wins). */
const FLAVOUR_NOTE_KEYS = [
  "flavour_notes",
  "flavor_notes",
  "aroma_notes",
  "short_descriptor",
] as const;

export function getFlavourNotes(product: {
  metafields?: Array<{ key: string; value: string }> | undefined;
}): string | null {
  const fields = product.metafields;
  if (!fields?.length) return null;
  for (const key of FLAVOUR_NOTE_KEYS) {
    const raw = fields.find((m) => m.key === key)?.value?.trim();
    if (raw) return raw;
  }
  return null;
}
