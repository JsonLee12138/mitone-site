import { en } from "./en";
import type { Locale, SiteCopy } from "./types";
import { zh } from "./zh";

export type { Locale, SiteCopy };

export const LOCALES: readonly Locale[] = ["zh", "en"] as const;

export const NON_DEFAULT_LOCALES: readonly Exclude<Locale, "zh">[] = ["en"] as const;

const DICTIONARIES: Record<Locale, SiteCopy> = {
  zh,
  en,
};

export function getCopy(locale: Locale): SiteCopy {
  return DICTIONARIES[locale] ?? zh;
}

export function isLocale(value: string | undefined): value is Locale {
  return value === "zh" || value === "en";
}

export function localePath(locale: Locale, subpath = ""): string {
  const clean = subpath.replace(/^\/+/, "").replace(/\/+$/, "");
  const prefix = locale === "zh" ? "" : `/${locale}`;
  if (!clean) {
    return prefix ? `${prefix}/` : "/";
  }
  return `${prefix}/${clean}/`;
}
