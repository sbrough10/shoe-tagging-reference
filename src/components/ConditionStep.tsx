import { CircleHelp, ThumbsDown, ThumbsUp } from "lucide-react";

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

const OPTIONS: { value: ConditionAnswer; label: string; hint: string; icon: typeof ThumbsUp }[] = [
  { value: "yes", label: "Yes", hint: "One or more of these apply", icon: ThumbsUp },
  { value: "unsure", label: "Unsure", hint: "I can't tell", icon: CircleHelp },
  { value: "no", label: "No", hint: "None of these apply", icon: ThumbsDown },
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
          Does this shoe have <strong className="text-foreground">any</strong> of these problems?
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
              className="w-full justify-start"
              onClick={() => onSelect(value)}
            >
              <Icon aria-hidden="true" />
              <span>{label}</span>
              <span className="ml-auto text-sm font-normal opacity-80">{hint}</span>
            </Button>
          ))}
        </div>

        <p className="text-sm text-muted-foreground">
          Choosing <strong>Yes</strong> or <strong>Unsure</strong> sends the shoe to the expert box
          right away. Choosing <strong>No</strong> moves on to the size tag.
        </p>
      </CardContent>
    </Card>
  );
}
