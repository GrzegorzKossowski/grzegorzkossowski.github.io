// src/utils/categories.ts
// Jedno źródło prawdy o kategoriach:
// - lista dozwolonych wartości pola `category` w plikach .md (schemat w src/content/config.ts),
// - kolejność i nazwy w menu „Moje światy”.
// Nowa kategoria = dopisz ją tutaj (wartość + nazwa). W menu pojawi się sama,
// gdy powstanie pierwsza książka z tą kategorią.
import { slugify } from "./slugify";

// Kolejność = kolejność w menu
export const CATEGORY_VALUES = [
  "romantasy",
  "fantastyka",
  "romans",
  "erotyka",
  "sf",
  "horror",
  "kryminał",
  "sensacja",
  "thriller",
  "poezja",
  "poradniki",
  "dziecięca",
  "inne",
] as const;

export type Category = (typeof CATEGORY_VALUES)[number];

// Nazwy wyświetlane (tam, gdzie nie wystarczy wielka pierwsza litera)
const CATEGORY_LABELS: Partial<Record<Category, string>> = {
  sf: "SF",
};

export const categoryLabel = (value: string): string =>
  CATEGORY_LABELS[value as Category] ?? value.charAt(0).toUpperCase() + value.slice(1);

export const categorySlug = (value: string): string => slugify(value);
