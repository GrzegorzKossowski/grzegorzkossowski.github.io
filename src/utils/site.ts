// src/utils/site.ts – wspólne dane strony (metadane, SEO)
export const SITE_NAME = "Grzegorz Kossowski";

export const SITE_DESCRIPTION =
  "Grzegorz Kossowski – autor romansów, romantasy, fantastyki i isekai. Nowości, zapowiedzi, serie i pełny katalog ebooków i audiobooków.";

// Obraz używany w podglądach linków, gdy strona nie ma własnego
export const DEFAULT_OG_IMAGE = "/images/latest-book-mockup-4.jpg";

/** Krótki opis do metadanych: pierwszy akapit treści Markdown, bez formatowania, max ~160 znaków */
export const excerpt = (markdown: string | undefined, max = 160): string | undefined => {
  if (!markdown) return undefined;
  const firstParagraph = markdown
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .find((p) => p && !p.startsWith("#"));
  if (!firstParagraph) return undefined;
  const plain = firstParagraph
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[*_`>#]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (plain.length <= max) return plain;
  return plain.slice(0, plain.lastIndexOf(" ", max - 1)).replace(/[,;:.\s]+$/, "") + "…";
};
