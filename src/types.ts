import type { ShoeCategory } from "@/lib/sizes";

export type ConditionAnswer = "zero-defects" | "defects-visible" | "unsure";

export type Stage = "condition" | "size" | "confirmMissing" | "result";

export type Result =
  | { kind: "box"; box: "expert"; title: string; detail: string }
  | { kind: "category"; category: ShoeCategory; us: number; eu: number; detail: string };
