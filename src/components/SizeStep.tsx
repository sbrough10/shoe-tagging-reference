import { ArrowLeft, ArrowRight, EyeOff, Info } from "lucide-react";
import { useState } from "react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatSize, parseSizeInputDetailed, type ParsedSize } from "@/lib/sizes";

export type SingleSize =
  | { which: "us"; value: number; adjustments: string[] }
  | { which: "eu"; value: number; adjustments: string[] };

interface SizeStepProps {
  usInput: string;
  euInput: string;
  onUsChange: (value: string) => void;
  onEuChange: (value: string) => void;
  onBack: () => void;
  onUnreadable: () => void;
  onSingleSize: (size: SingleSize) => void;
  onBothSizes: (us: ParsedSize, eu: ParsedSize) => void;
}

export function SizeStep({
  usInput,
  euInput,
  onUsChange,
  onEuChange,
  onBack,
  onUnreadable,
  onSingleSize,
  onBothSizes,
}: SizeStepProps) {
  const [usError, setUsError] = useState<string | null>(null);
  const [euError, setEuError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const usText = usInput.trim();
    const euText = euInput.trim();
    const us = usText ? parseSizeInputDetailed(usText) : null;
    const eu = euText ? parseSizeInputDetailed(euText) : null;

    setFormError(null);
    setUsError(
      usText && us === null ? "Enter a size like 9.5, 9 1/2, or 9.5M." : null,
    );
    setEuError(
      euText && eu === null ? "Enter a size like 42.5, 42 1/2, or EU 42.5." : null,
    );

    if (!usText && !euText) {
      setFormError(
        "Enter both sizes from the tag — or tap “Unreadable or missing tag” below if you can't read them.",
      );
      return;
    }
    if ((usText && us === null) || (euText && eu === null)) return;
    if (us !== null && eu !== null) onBothSizes(us, eu);
    else if (us !== null)
      onSingleSize({ which: "us", value: us.value, adjustments: us.adjustments });
    else if (eu !== null)
      onSingleSize({ which: "eu", value: eu.value, adjustments: eu.adjustments });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2>Step 2: Read the size tag</h2>
        </CardTitle>
        <p className="text-base text-muted-foreground">
          Look for the size label{" "}
          <strong className="text-foreground">inside the shoe</strong> (usually
          on the tongue or under the insole).
        </p>
      </CardHeader>
      <CardContent className="space-y-5">
        <Alert>
          <Info aria-hidden="true" />
          <div>
            <AlertTitle>Which numbers do I use?</AlertTitle>
            <AlertDescription className="space-y-3">
              <p>
                Use the number marked <strong>US</strong> for the US size.
              </p>
              <p>
                Use the number marked <strong>EU</strong>, <strong>EUR</strong>,{" "}
                <strong>EURO</strong>, or <strong>FR</strong> (meaning France)
                for the European size.
              </p>
              <p>
                <strong>Ignore UK, JA, and CM</strong> numbers.
              </p>
            </AlertDescription>
          </div>
        </Alert>

        <Alert>
          <Info aria-hidden="true" />
          <div>
            <AlertTitle>Letters next to a size</AlertTitle>
            <AlertDescription>
              You can type the size exactly as it appears on the tag — letters
              and words like <strong>US</strong>, <strong>M</strong>,{" "}
              <strong>W</strong>, narrow, or wide included. We'll strip those
              out, convert fractions, round the size if needed, and tell you
              on the result page what we changed.
            </AlertDescription>
          </div>
        </Alert>

        <div
          aria-hidden="true"
          className="rounded-lg border border-dashed bg-muted/60 px-4 py-3 font-mono text-sm"
        >
          <p className="mb-1 font-sans text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Example tag
          </p>
          <p>
            <strong>US 9½</strong> · <strong>EU 42½</strong>
          </p>
          <p className="text-muted-foreground line-through">
            <span>UK 9 · JP 27½ · CM 27½ — ignore these</span>
          </p>
          <p className="text-muted-foreground">
            <span>
              US 9½ <strong>M</strong> · EU 42½ <strong>W</strong> — you can
              type it like that; we’ll remove the M and W and use 9.5 and 42.5
            </span>
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <p className="text-base font-medium">
            Tap a box below, then type the number from the tag
          </p>
          <div className="space-y-1.5">
            <Label htmlFor="us-size">US size</Label>
            <Input
              id="us-size"
              className="cursor-text border-2 bg-muted/40"
              inputMode="text"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              autoComplete="off"
              value={usInput}
              aria-invalid={usError !== null}
              aria-describedby={usError ? "us-size-error" : "us-size-hint"}
              onChange={(event) => {
                onUsChange(event.target.value);
                setUsError(null);
                setFormError(null);
              }}
            />
            {usError ? (
              <p
                id="us-size-error"
                role="alert"
                className="text-base font-medium text-destructive"
              >
                {usError}
              </p>
            ) : (
              <p id="us-size-hint" className="text-sm text-muted-foreground">
                Type it like on the tag — <strong>9.5</strong>,{" "}
                <strong>9 1/2</strong>, <strong>US 9.5</strong>, or{" "}
                <strong>9.5M</strong> all work. We'll strip letters/words,
                turn fractions into decimals, and round to 9.5 if needed.
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="eu-size">
              European size (EU / EUR / EURO / FR)
            </Label>
            <Input
              id="eu-size"
              className="cursor-text border-2 bg-muted/40"
              inputMode="text"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              autoComplete="off"
              value={euInput}
              aria-invalid={euError !== null}
              aria-describedby={euError ? "eu-size-error" : "eu-size-hint"}
              onChange={(event) => {
                onEuChange(event.target.value);
                setEuError(null);
                setFormError(null);
              }}
            />
            {euError ? (
              <p
                id="eu-size-error"
                role="alert"
                className="text-base font-medium text-destructive"
              >
                {euError}
              </p>
            ) : (
              <p id="eu-size-hint" className="text-sm text-muted-foreground">
                Type it like on the tag — <strong>42.5</strong>,{" "}
                <strong>42 1/2</strong>, or <strong>EU 42.5</strong>. We'll
                strip letters/words, turn fractions into decimals, and round
                to 42.5 if needed.
              </p>
            )}
          </div>

          {formError && (
            <Alert variant="destructive">
              <div>
                <AlertDescription>{formError}</AlertDescription>
              </div>
            </Alert>
          )}

          <Button type="submit" size="lg" className="w-full">
            Check sizes
            <ArrowRight aria-hidden="true" />
          </Button>
        </form>

        <Button
          type="button"
          variant="outline"
          size="lg"
          className="w-full"
          onClick={onUnreadable}
        >
          <EyeOff aria-hidden="true" />
          Unreadable or missing tag
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="lg"
          className="w-full"
          onClick={onBack}
        >
          <ArrowLeft aria-hidden="true" />
          Back to condition check
        </Button>
      </CardContent>
    </Card>
  );
}

export function describeSingleSize(size: SingleSize): {
  enteredLabel: string;
  missingLabel: string;
} {
  return size.which === "us"
    ? {
        enteredLabel: `US size ${formatSize(size.value)}`,
        missingLabel: "European (EU) size",
      }
    : {
        enteredLabel: `European (EU) size ${formatSize(size.value)}`,
        missingLabel: "US size",
      };
}
