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

const VULGAR_FRACTIONS: Record<string, number> = {
  "½": 1 / 2,
  "¼": 1 / 4,
  "¾": 3 / 4,
  "⅛": 1 / 8,
  "⅜": 3 / 8,
  "⅝": 5 / 8,
  "⅞": 7 / 8,
  "⅓": 1 / 3,
  "⅔": 2 / 3,
};

// Mixed fraction, pure fraction, whole+vulgar fraction, lone vulgar
// fraction, then plain decimal — in that order so "9 1/2" is one token.
const SIZE_TOKEN =
  /(\d+)(?:\s*[-–—]\s*|\s+)(\d+)\s*\/\s*(\d+)|(\d+)\s*\/\s*(\d+)|(\d+)\s*([½¼¾⅛⅜⅝⅞⅓⅔])|([½¼¾⅛⅜⅝⅞⅓⅔])|(\d+(?:[.,]\d+)?)/u;

/** Text left around the size token, minus surrounding punctuation/spacing. */
function cleanRemovedPart(part: string): string {
  return part
    .replace(/\s+/g, " ")
    .replace(/^[^\p{L}\p{N}]+/u, "")
    .replace(/[^\p{L}\p{N}]+$/u, "")
    .trim();
}

export interface ParsedSize {
  /** Size rounded to the nearest whole or .5, used for categorization. */
  value: number;
  /** Size after fraction/decimal conversion, before rounding. */
  rawValue: number;
  /** Human-readable notes on changes made to the typed input, e.g. removed letters. */
  adjustments: string[];
}

/** Alias kept short for call sites that only need the parse outcome. */
export type SizeParseResult = ParsedSize;

/**
 * Parse a typed shoe size, cleaning up whatever else was typed around it:
 * labels and words ("US 9.5", "42.5 narrow", "9.5M wide") are stripped,
 * fractions ("1/2", "9 1/2", "9½") are converted to decimals, and the
 * result is rounded to the nearest whole or .5. Every change is reported
 * in `adjustments` so the result page can tell the user what was changed.
 * Returns null if no size can be found.
 */
export function parseSizeInputDetailed(raw: string): ParsedSize | null {
  const text = raw.trim();
  if (!text) return null;

  const match = SIZE_TOKEN.exec(text);
  if (!match) return null;

  const adjustments: string[] = [];

  const removed = [text.slice(0, match.index), text.slice(match.index + match[0].length)]
    .map(cleanRemovedPart)
    .filter(Boolean)
    .join(" ");
  if (removed) adjustments.push(`removed “${removed}”`);

  let rawValue: number;
  // A fraction (or comma decimal) still counts as changed even when it
  // needs no rounding; fraction conversion and rounding are reported
  // together as a single "changed X to Y" note below.
  let converted = false;
  if (match[1] !== undefined) {
    const denominator = Number(match[3]);
    if (denominator === 0) return null;
    rawValue = Number(match[1]) + Number(match[2]) / denominator;
    converted = true;
  } else if (match[4] !== undefined) {
    const denominator = Number(match[5]);
    if (denominator === 0) return null;
    rawValue = Number(match[4]) / denominator;
    converted = true;
  } else if (match[6] !== undefined) {
    rawValue = Number(match[6]) + VULGAR_FRACTIONS[match[7]];
    converted = true;
  } else if (match[8] !== undefined) {
    rawValue = VULGAR_FRACTIONS[match[8]];
    converted = true;
  } else {
    rawValue = Number(match[9].replace(",", "."));
    converted = match[9].includes(",");
  }

  if (!Number.isFinite(rawValue) || rawValue <= 0) return null;

  const value = roundToHalf(rawValue);
  if (converted || Math.abs(value - rawValue) > 1e-9) {
    adjustments.push(`changed ${match[0].trim()} to ${formatSize(value)}`);
  }

  return { value, rawValue, adjustments };
}

/**
 * Parse a typed shoe size and round it to the nearest whole or .5.
 * Accepts decimals ("9.5", "9,5"), pure fractions ("1/2" -> 0.5) and
 * mixed fractions ("9 1/2", "9-1/2", "9½"); letters and words around the
 * size ("US 9.5", "9.5M", "42.5 narrow") are ignored. Returns null if
 * not a size. Use {@link parseSizeInputDetailed} to also get the changes made.
 */
export function parseSizeInput(raw: string): number | null {
  return parseSizeInputDetailed(raw)?.value ?? null;
}

/** Round to the nearest whole number or .5 (e.g. 9.7 -> 9.5, 1/4 -> 0.5). */
export function roundToHalf(value: number): number {
  return Math.round(value * 2) / 2;
}

const EPSILON = 1e-9;

/** Distance from `us` to the closest size in `sizes` (a size or a contiguous range). */
function distanceToSizes(us: number, sizes: number[]): number {
  return Math.min(...sizes.map((size) => Math.abs(us - size)));
}

/**
 * Correlate the US and EU sizes against the spec tables.
 *
 * The EU size selects the row. Within that row, the US size goes to
 * whichever side — male size, or female size/range — it is numerically
 * closer to, whether it falls between those sizes or above/below them
 * (e.g. EU 39 lists male US 7 and female US 8.5, so US 9 is female).
 * Only an equidistant US size, or an EU size that is not in the tables
 * at all, goes to "expert". Rows listing a single US size (preschool,
 * and the largest male-only sizes) have no male/female choice to make,
 * so they still require an exact match.
 */
export function classifySizes(us: number, eu: number): Classification {
  interface Candidate {
    category: ShoeCategory;
    distance: number;
  }

  const row = SIZED_ROWS.find((candidate) => candidate.eu.includes(eu));
  if (row) {
    const candidates: Candidate[] = [];

    if (row.maleCategory && row.maleUs !== undefined) {
      candidates.push({
        category: row.maleCategory === "Adult" ? "M" : "B",
        distance: Math.abs(us - row.maleUs),
      });
    }
    if (row.femaleCategory && row.femaleUs.length > 0) {
      candidates.push({
        category: row.femaleCategory === "Adult" ? "F" : "G",
        distance: distanceToSizes(us, row.femaleUs),
      });
    }

    if (candidates.length === 0) return { kind: "expert" };
    // Single listed size (largest male-only rows): nothing to choose between.
    if (candidates.length === 1) {
      return candidates[0].distance <= EPSILON
        ? { kind: "category", category: candidates[0].category }
        : { kind: "expert" };
    }

    candidates.sort((a, b) => a.distance - b.distance);
    const [nearest, next] = candidates;
    // Squarely between the male and female sizes: no clear winner.
    if (next && Math.abs(nearest.distance - next.distance) <= EPSILON) {
      return { kind: "expert" };
    }
    return { kind: "category", category: nearest.category };
  }

  const preschool = PRESCHOOL_ROWS.find((candidate) => candidate.eu.includes(eu));
  if (preschool && Math.abs(us - preschool.us) <= EPSILON) {
    return { kind: "category", category: "P" };
  }

  return { kind: "expert" };
}

/** Format a normalized size for display: 9 -> "9", 9.5 -> "9.5". */
export function formatSize(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
}
