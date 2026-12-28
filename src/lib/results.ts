import type { ShoeCategory } from "./sizes";
import { formatSize } from "./sizes";
import type { ConditionAnswer, Result } from "@/types";

export function expertForCondition(
  answer: Exclude<ConditionAnswer, "zero-defects">,
): Result {
  return {
    kind: "box",
    box: "expert",
    title: "Expert box",
    detail:
      answer === "defects-visible"
        ? "This shoe has a problem from Step 1 (missing or damaged laces, holes or rips, badly worn soles, or heavy staining). It needs an expert's eye — don't tag it yourself."
        : "You're not sure this shoe is in good enough condition. That's OK — an expert will check it. Don't tag it yourself.",
  };
}

export function expertForMissingTag(): Result {
  return {
    kind: "box",
    box: "expert",
    title: "Expert box",
    detail:
      "The size tag is unreadable or missing, so we can't tell which category this shoe belongs to. Put the shoe in the expert box.",
  };
}

export function expertForMissingSize(
  enteredLabel: string,
  missingLabel: string,
  sizeAdjustments?: string[],
): Result {
  return {
    kind: "box",
    box: "expert",
    title: "Expert box",
    detail: `You found the ${enteredLabel}, but the ${missingLabel.toLowerCase()} is missing or unreadable. We need both sizes to tag this shoe, so put it in the expert box.`,
    sizeAdjustments,
  };
}

export function expertForMismatchedSizes(
  us: number,
  eu: number,
  sizeAdjustments?: string[],
): Result {
  return {
    kind: "box",
    box: "expert",
    title: "Expert box",
    detail: `US ${formatSize(us)} and EU ${formatSize(eu)} don't clearly fall into a single category — the US size may be equidistant from the male and female sizes for that EU size, or that EU size isn't on the chart. An expert will sort this one out.`,
    sizeAdjustments,
  };
}

export function categoryResult(
  category: ShoeCategory,
  us: number,
  eu: number,
  sizeAdjustments?: string[],
): Result {
  return {
    kind: "category",
    category,
    us,
    eu,
    detail: `Write on shoe's tag exactly as shown below.`,
    sizeAdjustments,
  };
}
