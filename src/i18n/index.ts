import type { Locale } from "./config";
import { enDictionary, type Dictionary } from "./dictionaries/en";
import { arDictionary } from "./dictionaries/ar";

export function getDictionary(locale: Locale): Dictionary {
  return locale === "ar" ? arDictionary : enDictionary;
}

export type { Dictionary };
export * from "./config";
