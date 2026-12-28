import { Footprints } from "lucide-react";
import { useEffect, useState } from "react";

import { ConditionStep } from "@/components/ConditionStep";
import { MissingSizeCheck } from "@/components/MissingSizeCheck";
import { RestartDialog } from "@/components/RestartDialog";
import { ResultScreen } from "@/components/ResultScreen";
import { SizeStep, describeSingleSize, type SingleSize } from "@/components/SizeStep";
import { classifySizes, type ParsedSize } from "@/lib/sizes";
import {
  categoryResult,
  expertForCondition,
  expertForMismatchedSizes,
  expertForMissingSize,
  expertForMissingTag,
} from "@/lib/results";
import { cn } from "@/lib/utils";
import type { ConditionAnswer, Result, Stage } from "@/types";

const STEP_LABELS = ["Condition", "Sizes", "Result"] as const;

function stepIndex(stage: Stage): number {
  switch (stage) {
    case "condition":
      return 0;
    case "size":
    case "confirmMissing":
      return 1;
    case "result":
      return 2;
  }
}

export default function App() {
  const [stage, setStage] = useState<Stage>("condition");
  const [condition, setCondition] = useState<ConditionAnswer | null>(null);
  const [usInput, setUsInput] = useState("");
  const [euInput, setEuInput] = useState("");
  const [singleSize, setSingleSize] = useState<SingleSize | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [resultReturnStage, setResultReturnStage] = useState<Exclude<Stage, "result">>("condition");

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [stage]);

  function showResult(next: Result, returnTo: Exclude<Stage, "result">) {
    setResult(next);
    setResultReturnStage(returnTo);
    setStage("result");
  }

  function handleCondition(answer: ConditionAnswer) {
    setCondition(answer);
    if (answer === "zero-defects") {
      setStage("size");
    } else {
      showResult(expertForCondition(answer), "condition");
    }
  }

  function handleBothSizes(us: ParsedSize, eu: ParsedSize) {
    setSingleSize(null);
    const classification = classifySizes(us.value, eu.value);
    const sizeAdjustments = [
      ...us.adjustments.map((adjustment) => `US size: ${adjustment}`),
      ...eu.adjustments.map((adjustment) => `European (EU) size: ${adjustment}`),
    ];
    showResult(
      classification.kind === "category"
        ? categoryResult(classification.category, us.value, eu.value, sizeAdjustments)
        : expertForMismatchedSizes(us.value, eu.value, sizeAdjustments),
      "size",
    );
  }

  function handleSingleSize(size: SingleSize) {
    setSingleSize(size);
    setStage("confirmMissing");
  }

  function handleConfirmMissing() {
    if (!singleSize) return;
    const { enteredLabel, missingLabel } = describeSingleSize(singleSize);
    const label = singleSize.which === "us" ? "US size" : "European (EU) size";
    const sizeAdjustments = singleSize.adjustments.map(
      (adjustment) => `${label}: ${adjustment}`,
    );
    showResult(
      expertForMissingSize(enteredLabel, missingLabel, sizeAdjustments),
      "size",
    );
  }

  function handleRestart() {
    setStage("condition");
    setCondition(null);
    setUsInput("");
    setEuInput("");
    setSingleSize(null);
    setResult(null);
    setResultReturnStage("condition");
  }

  const currentStep = stepIndex(stage);
  const single = singleSize ? describeSingleSize(singleSize) : null;

  // Steps the user has already reached can be tapped to go back to them.
  const clickableSteps: number[] =
    stage === "condition"
      ? []
      : stage === "size"
        ? [0]
        : stage === "confirmMissing"
          ? [0, 1]
          : resultReturnStage === "condition"
            ? [0]
            : [0, 1];

  function goToStep(index: number) {
    if (index === 0) setStage("condition");
    else if (index === 1) setStage("size");
  }

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-xl flex-col px-4 pb-6 pt-5 sm:pt-10">
      <header className="mb-5 text-center">
        <div className="mb-2 flex items-center justify-center gap-2">
          <span className="flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Footprints aria-hidden="true" className="size-6" />
          </span>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Shoe tagging helper</h1>
        </div>
        <p className="text-base text-muted-foreground">
          Answer two quick checks to tag this shoe correctly.
        </p>
      </header>

      <ol className="mb-5 flex items-center justify-between" aria-label={`Progress: step ${currentStep + 1} of 3`}>
        {STEP_LABELS.map((label, index) => {
          const state =
            index < currentStep ? "done" : index === currentStep ? "current" : "todo";
          const clickable = clickableSteps.includes(index);
          const content = (
            <>
              <span
                aria-hidden="true"
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold",
                  state === "todo" && "bg-muted text-muted-foreground",
                  state === "current" && "bg-primary text-primary-foreground",
                  state === "done" && "bg-primary/25 text-primary",
                )}
              >
                {index + 1}
              </span>
              <span
                className={cn(
                  "text-sm font-semibold",
                  state === "todo" ? "text-muted-foreground" : "text-foreground",
                  clickable && "underline decoration-dotted underline-offset-4",
                )}
              >
                {label}
              </span>
            </>
          );
          return (
            <li key={label} className="flex items-center" aria-current={state === "current" ? "step" : undefined}>
              {clickable ? (
                <button
                  type="button"
                  onClick={() => goToStep(index)}
                  aria-label={`Go back to step ${index + 1}: ${label}`}
                  title={`Go back to step ${index + 1}: ${label}`}
                  className="-m-1 flex cursor-pointer items-center gap-2 rounded-full p-1 transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {content}
                </button>
              ) : (
                <span className="flex items-center gap-2">{content}</span>
              )}
            </li>
          );
        })}
      </ol>

      <main className="flex-1">
        {stage === "condition" && (
          <ConditionStep answer={condition} onSelect={handleCondition} />
        )}

        {stage === "size" && (
          <SizeStep
            usInput={usInput}
            euInput={euInput}
            onUsChange={setUsInput}
            onEuChange={setEuInput}
            onBack={() => setStage("condition")}
            onUnreadable={() => showResult(expertForMissingTag(), "size")}
            onSingleSize={handleSingleSize}
            onBothSizes={handleBothSizes}
          />
        )}

        {stage === "confirmMissing" && single && (
          <MissingSizeCheck
            enteredLabel={single.enteredLabel}
            missingLabel={single.missingLabel}
            onConfirmMissing={handleConfirmMissing}
            onBack={() => setStage("size")}
          />
        )}

        {stage === "result" && result && (
          <ResultScreen
            result={result}
            backLabel={
              resultReturnStage === "condition"
                ? "Back to condition check"
                : "Back to size tag"
            }
            onBack={() => setStage(resultReturnStage)}
          />
        )}
      </main>

      <footer className="mt-6 flex justify-center">
        <RestartDialog onConfirm={handleRestart} />
      </footer>
    </div>
  );
}
