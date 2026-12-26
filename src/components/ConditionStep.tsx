import { CheckCircle2, CircleHelp, TriangleAlert } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ConditionAnswer } from "@/types";

const PROBLEMS = [
  "Missing laces",
  "Damaged laces",
  "Holes or rips anywhere on the shoe",
  "Soles that are badly worn",
  "Significant staining on the top of the shoe",
];

const OPTIONS: {
  value: ConditionAnswer;
  label: string;
  hint: string;
  icon: typeof CheckCircle2;
}[] = [
  {
    value: "zero-defects",
    label: "Zero defects",
    hint: "None of these apply",
    icon: CheckCircle2,
  },
  {
    value: "defects-visible",
    label: "Defects visible",
    hint: "One or more of these apply",
    icon: TriangleAlert,
  },
  { value: "unsure", label: "Unsure", hint: "I can't tell", icon: CircleHelp },
];

interface ConditionStepProps {
  answer: ConditionAnswer | null;
  onSelect: (answer: ConditionAnswer) => void;
}

export function ConditionStep({ answer, onSelect }: ConditionStepProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2>Step 1: Check the shoe's condition</h2>
        </CardTitle>
        <p className="text-base text-muted-foreground">
          Does this shoe have <strong className="text-foreground">any</strong>{" "}
          of these problems?
        </p>
      </CardHeader>
      <CardContent className="space-y-5">
        <ul className="space-y-2 rounded-lg bg-muted px-4 py-3 text-base">
          {PROBLEMS.map((problem) => (
            <li key={problem} className="flex gap-2">
              <span aria-hidden="true" className="font-bold text-destructive">
                •
              </span>
              {problem}
            </li>
          ))}
        </ul>

        <div className="space-y-2" role="group" aria-label="Condition answer">
          {OPTIONS.map(({ value, label, hint, icon: Icon }) => (
            <Button
              key={value}
              type="button"
              size="lg"
              variant={answer === value ? "default" : "outline"}
              aria-pressed={answer === value}
              className="h-auto min-h-14 w-full justify-start whitespace-normal px-5 py-3 text-left"
              onClick={() => onSelect(value)}
            >
              <Icon aria-hidden="true" className="shrink-0" />
              <span className="flex min-w-0 flex-col items-start gap-0.5 text-left">
                <span>{label}</span>
                <span className="text-sm font-normal opacity-80">{hint}</span>
              </span>
            </Button>
          ))}
        </div>

        <p className="text-sm text-muted-foreground">
          Choosing <strong>Defects visible</strong> or <strong>Unsure</strong>{" "}
          sends the shoe to the expert box right away. Choosing{" "}
          <strong>Zero defects</strong> moves on to the size tag.
        </p>
      </CardContent>
    </Card>
  );
}
