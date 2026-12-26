import { Footprints } from "lucide-react";
import { useEffect, useState } from "react";

import { ConditionStep } from "@/components/ConditionStep";
import { MissingSizeCheck } from "@/components/MissingSizeCheck";
import { RestartDialog } from "@/components/RestartDialog";
import { ResultScreen } from "@/components/ResultScreen";
import { SizeStep, describeSingleSize, type SingleSize } from "@/components/SizeStep";
import { classifySizes } from "@/lib/sizes";
import {
  categoryResult,
  expertForCondition,
  expertForMismatchedSizes,
  exportForMissingSize,
  exportForMissingTag,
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
    if (answer === "no") {
      setStage("size");
    } else {
      showResult(expertForCondition(answer), "condition");
    }
  }

  function handleBothSizes(us: number, eu: number) {
    setSingleSize(null);
    const classification = classifySizes(us, eu);
    showResult(
      classification.kind === "category"
        ? categoryResult(classification.category, us, eu)
        : expertForMismatchedSizes(us, eu),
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
    showResult(exportForMissingSize(enteredLabel, missingLabel), "size");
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

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-xl flex-col px-4 pb-6 pt-5 sm:pt-10">
      <header className="mb-5 text-center">
        <div className="mb-2 flex items-center justify-center gap-2">
          <span className="flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Footprints aria-hidden="true" className="size-6" />
          </span>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Shoe Sorting Helper</h1>
        </div>
        <p className="text-base text-muted-foreground">
          Answer two quick checks to tag this shoe correctly.
        </p>
      </header>

      <ol className="mb-5 flex items-center justify-between" aria-label={`Progress: step ${currentStep + 1} of 3`}>
        {STEP_LABELS.map((label, index) => {
          const state =
            index < currentStep ? "done" : index === currentStep ? "current" : "todo";
          return (
            <li key={label} className="flex items-center gap-2" aria-current={state === "current" ? "step" : undefined}>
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
                )}
              >
                {label}
              </span>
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
            onUnreadable={() => showResult(exportForMissingTag(), "size")}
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
