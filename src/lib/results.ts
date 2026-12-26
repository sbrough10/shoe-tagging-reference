import type { ShoeCategory } from "./sizes";
import { formatSize } from "./sizes";
import type { ConditionAnswer, Result } from "@/types";

export function expertForCondition(answer: Exclude<ConditionAnswer, "no">): Result {
  return {
    kind: "box",
    box: "expert",
    title: "Expert box",
    detail:
      answer === "yes"
        ? "This shoe has a problem from Step 1 (missing or damaged laces, holes or rips, badly worn soles, or heavy staining). It needs an expert's eye — don't tag it yourself."
        : "You're not sure this shoe is in good enough condition. That's OK — an expert will check it. Don't tag it yourself.",
  };
}

export function exportForMissingTag(): Result {
  return {
    kind: "box",
    box: "export",
    title: "Export box",
    detail:
      "The size tag is unreadable or missing, so we can't tell which category this shoe belongs to. Put the shoe in the export box.",
  };
}

export function exportForMissingSize(enteredLabel: string, missingLabel: string): Result {
  return {
    kind: "box",
    box: "export",
    title: "Export box",
    detail: `You found the ${enteredLabel}, but the ${missingLabel.toLowerCase()} is missing or unreadable. We need both sizes to tag this shoe, so put it in the export box.`,
  };
}

export function expertForMismatchedSizes(us: number, eu: number): Result {
  return {
    kind: "box",
    box: "expert",
    title: "Expert box",
    detail: `US ${formatSize(us)} and EU ${formatSize(eu)} don't match a single category on the size chart — they may fall between categories or outside its range. An expert will sort this one out.`,
  };
}

export function categoryResult(category: ShoeCategory, us: number, eu: number): Result {
  return {
    kind: "category",
    category,
    detail: `US ${formatSize(us)} and EU ${formatSize(eu)} match the ${category} category on the size chart. Write "${category}" on this shoe's tag.`,
  };
}
