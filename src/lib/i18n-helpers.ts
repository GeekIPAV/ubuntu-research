import type { I18nText } from "@/data/articles";

export function tx(field: I18nText, lang: "pt" | "en"): string {
  return field[lang];
}
