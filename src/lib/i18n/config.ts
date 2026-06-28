// Lightweight i18n layer.
// Spanish is the only locale for now, but strings live in a JSON dictionary
// so adding locales later only means adding files and a resolver.
import es from "./es.json";

export const locales = ["es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";

export type Dictionary = typeof es;

const dictionaries: Record<Locale, Dictionary> = { es };

/**
 * Returns the dictionary for a locale. Works in both Server and Client
 * Components because the JSON is bundled (no async fetch needed).
 */
export function getDictionary(locale: Locale = defaultLocale): Dictionary {
  return dictionaries[locale] ?? dictionaries[defaultLocale];
}

// Convenience export: the active dictionary. Components can do
// `import { dict } from "@/lib/i18n/config"` and read `dict.home.heroTitle`.
export const dict: Dictionary = getDictionary(defaultLocale);
