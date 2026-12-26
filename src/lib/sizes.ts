import { PRESCHOOL_ROWS, SIZED_ROWS } from "./size-data";

/** Category abbreviations written on the tag: Male, Female, Boys, Girls, Preschool. */
export type ShoeCategory = "M" | "F" | "B" | "G" | "P";

export const CATEGORY_LABELS: Record<ShoeCategory, string> = {
  M: "Male",
  F: "Female",
  B: "Boys",
  G: "Girls",
  P: "Preschool",
};

export type Classification =
  | { kind: "category"; category: ShoeCategory }
  | { kind: "expert" };

/**
 * Parse a typed shoe size and round it to the nearest whole or .5.
 * Accepts decimals ("9.5", "9,5"), pure fractions ("1/2" -> 0.5) and
 * mixed fractions ("9 1/2", "9-1/2", "9½"). Trailing width letters
 * ("9.5M", "9W", "42.5 narrow") are ignored. Returns null if not a size.
 */
export function parseSizeInput(raw: string): number | null {
  const text = raw
    .trim()
    .replace("½", " 1/2")
    .replace("¼", " 1/4")
    .replace("¾", " 3/4")
    .replace(/\s+/g, " ")
    .replace(/\s*[A-Za-z]+$/, "");
  if (!text) return null;

  const mixed = text.match(/^(\d+)(?:[-\s])(\d+)\s*\/\s*(\d+)$/);
  const fraction = text.match(/^(\d+)\s*\/\s*(\d+)$/);
  const decimal = text.match(/^\d+(?:[.,]\d+)?$/);

  let value: number;
  if (mixed) {
    const denominator = Number(mixed[3]);
    if (denominator === 0) return null;
    value = Number(mixed[1]) + Number(mixed[2]) / denominator;
  } else if (fraction) {
    const denominator = Number(fraction[2]);
    if (denominator === 0) return null;
    value = Number(fraction[1]) / denominator;
  } else if (decimal) {
    value = Number(text.replace(",", "."));
  } else {
    return null;
  }

  if (!Number.isFinite(value) || value <= 0) return null;
  return roundToHalf(value);
}

/** Round to the nearest whole number or .5 (e.g. 9.7 -> 9.5, 1/4 -> 0.5). */
export function roundToHalf(value: number): number {
  return Math.round(value * 2) / 2;
}

/**
 * Correlate the US and EU sizes against the spec tables.
 * Only an exact US+EU pair match is unambiguous; anything else
 * (between rows, conflicting, or outside the tables) is "expert".
 */
export function classifySizes(us: number, eu: number): Classification {
  const matches = new Set<ShoeCategory>();

  for (const row of SIZED_ROWS) {
    if (!row.eu.includes(eu)) continue;
    if (row.maleCategory && row.maleUs === us) {
      matches.add(row.maleCategory === "Adult" ? "M" : "B");
    }
    if (row.femaleCategory && row.femaleUs.includes(us)) {
      matches.add(row.femaleCategory === "Adult" ? "F" : "G");
    }
  }
  for (const row of PRESCHOOL_ROWS) {
    if (row.eu.includes(eu) && row.us === us) matches.add("P");
  }

  return matches.size === 1
    ? { kind: "category", category: [...matches][0] }
    : { kind: "expert" };
}

/** Format a normalized size for display: 9 -> "9", 9.5 -> "9.5". */
export function formatSize(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
}
