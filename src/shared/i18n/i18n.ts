import { ARABIC, ARABIC_COUNTS } from "./ar.ts";

type Language = "en" | "ar";

const STORAGE_KEY = "nexed-language";

function readLanguage(): Language {
  try {
    return localStorage.getItem(STORAGE_KEY) === "ar" ? "ar" : "en";
  } catch {
    // Storage can be blocked by the browser's privacy settings.
    return "en";
  }
}

/** Fixed until the page reloads, so `t` can be used anywhere, even in constants. */
export const language = readLanguage();

export function applyLanguage() {
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
}

/** Reloads the page, so a form with unsaved changes asks first. */
export function switchLanguage(nextLanguage: Language) {
  localStorage.setItem(STORAGE_KEY, nextLanguage);
  window.location.reload();
}

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (placeholder, name) =>
    String(values[name] ?? placeholder),
  );

/**
 * Translates English text, which doubles as the key. `{name}` is replaced by
 * `values.name`. Text without a translation is shown in English.
 */
export function t(text: string, values: Record<string, string | number> = {}) {
  const template = language === "ar" ? (ARABIC[text] ?? text) : text;
  return fill(template, values);
}

type CountedNoun = keyof typeof ARABIC_COUNTS;

const arabicPlurals = new Intl.PluralRules("ar");

/** Formats a number of things, such as "1 user" or "3 users". */
export function formatCount(count: number, noun: CountedNoun) {
  if (language === "ar") {
    const forms: Partial<Record<Intl.LDMLPluralRule, string>> =
      ARABIC_COUNTS[noun];
    return fill(forms[arabicPlurals.select(count)] ?? "{count}", { count });
  }
  return `${count} ${noun}${count === 1 ? "" : "s"}`;
}
