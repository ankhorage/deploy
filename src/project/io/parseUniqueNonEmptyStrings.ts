import { isNonEmptyString } from '../history/validation/shared';

/*** Parse a list of distinct non-empty strings, or return undefined when the value is not one. */
export function parseUniqueNonEmptyStrings(value: unknown): readonly string[] | undefined {
  if (!Array.isArray(value) || !value.every(isNonEmptyString)) return undefined;
  return new Set(value).size === value.length ? value.slice() : undefined;
}
