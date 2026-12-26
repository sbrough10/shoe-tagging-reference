import type { ShoeCategory } from "@/lib/sizes";

export type ConditionAnswer = "yes" | "no" | "unsure";

export type Stage = "condition" | "size" | "confirmMissing" | "result";

export type Result =
  | { kind: "box"; box: "expert" | "export"; title: string; detail: string }
  | { kind: "category"; category: ShoeCategory; detail: string };
