import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface MissingSizeCheckProps {
  enteredLabel: string;
  missingLabel: string;
  onConfirmMissing: () => void;
  onBack: () => void;
}

export function MissingSizeCheck({
  enteredLabel,
  missingLabel,
  onConfirmMissing,
  onBack,
}: MissingSizeCheckProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2>Double-check: one size is missing</h2>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <p className="text-lg leading-relaxed">
          You entered the <strong>{enteredLabel}</strong>, but no {missingLabel.toLowerCase()}.
        </p>
        <p className="text-base leading-relaxed">
          Is the {missingLabel.toLowerCase()} <strong>missing or unreadable</strong> on the tag?
        </p>

        <div className="space-y-2">
          <Button type="button" size="lg" className="w-full" onClick={onConfirmMissing}>
            Yes — it's missing or unreadable
          </Button>
          <Button type="button" variant="outline" size="lg" className="w-full" onClick={onBack}>
            <ArrowLeft aria-hidden="true" />
            No — go back and add it
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
