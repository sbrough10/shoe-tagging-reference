import { ArrowLeft, CheckCircle2, TriangleAlert } from "lucide-react";

import { ShoeTag } from "@/components/ShoeTag";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CATEGORY_LABELS } from "@/lib/sizes";
import { cn } from "@/lib/utils";
import type { Result } from "@/types";

interface ResultScreenProps {
  result: Result;
  backLabel: string;
  onBack: () => void;
}

export function ResultScreen({ result, backLabel, onBack }: ResultScreenProps) {
  const styles =
    result.kind === "box"
      ? {
          card: "border-amber-600 bg-amber-50",
          icon: TriangleAlert,
          iconClass: "text-amber-700",
        }
      : {
          card: "border-primary bg-primary/5",
          icon: CheckCircle2,
          iconClass: "text-primary",
        };
  const Icon = styles.icon;

  return (
    <div aria-live="polite">
      <Card className={cn("border-2 text-center", styles.card)}>
        <CardHeader className="items-center pb-2">
          <Icon
            aria-hidden="true"
            className={cn("size-16", styles.iconClass)}
          />
          <CardTitle className="pt-3 text-3xl">
            {result.kind === "box" ? (
              <>
                Put this shoe in the
                <span className="block uppercase">“{result.box} box”</span>
              </>
            ) : (
              <>
                Tag this shoe as
                <span className="block text-5xl">
                  {result.category}
                  <span className="align-middle text-2xl font-semibold">
                    {" "}
                    — {CATEGORY_LABELS[result.category]}
                  </span>
                </span>
              </>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-lg leading-relaxed">{result.detail}</p>
          {result.kind === "category" && (
            <div className="mt-5 flex flex-col items-center gap-2">
              <ShoeTag
                category={result.category}
                usSize={result.us}
                euSize={result.eu}
                className="h-48 w-auto"
              />
              <p className="text-sm text-muted-foreground">
                Category on top, then US size, then EU size.
              </p>
            </div>
          )}
          {result.sizeAdjustments && result.sizeAdjustments.length > 0 && (
            <div className="mt-4 rounded-lg border bg-background/60 px-4 py-3 text-left">
              <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Changes made to your inputs
              </p>
              <ul className="mt-1 list-inside list-disc space-y-0.5 text-base">
                {result.sizeAdjustments.map((adjustment) => (
                  <li key={adjustment}>{adjustment}</li>
                ))}
              </ul>
            </div>
          )}
        </CardContent>
      </Card>

      <Button
        type="button"
        variant="outline"
        size="lg"
        className="mt-4 w-full"
        onClick={onBack}
      >
        <ArrowLeft aria-hidden="true" />
        {backLabel}
      </Button>
      <p className="mt-2 text-center text-sm text-muted-foreground">
        Changed your mind? Go back and fix your answer — nothing is lost.
      </p>
    </div>
  );
}
