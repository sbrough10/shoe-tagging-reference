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
