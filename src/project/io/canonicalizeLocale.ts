import { isNonEmptyString } from '../history/validation/shared';

/*** Canonicalize a single BCP 47 locale, or return undefined when the value is not a valid one. */
export function canonicalizeLocale(value: unknown): string | undefined {
  if (!isNonEmptyString(value)) return undefined;
  try {
    const locales = Intl.getCanonicalLocales(value);
    return locales.length === 1 ? locales[0] : undefined;
  } catch {
    return undefined;
  }
}
