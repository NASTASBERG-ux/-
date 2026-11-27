import Link from "next/link";
import { cn } from "@/lib/utils";
import { CheckIcon } from "@/components/icons";
import {
  movingSteps,
  type MovingStep,
  type MovingStepStatus,
} from "@/lib/moving-steps";

const circleStyles: Record<MovingStepStatus, string> = {
  done: "border-primary bg-primary text-surface",
  current: "border-primary bg-surface text-primary",
  upcoming: "border-muted bg-bg text-muted",
};

const labelStyles: Record<MovingStepStatus, string> = {
  done: "text-text",
  current: "text-primary",
  upcoming: "text-muted",
};

const statusLabels: Record<MovingStepStatus, string> = {
  done: "выполнен",
  current: "текущий шаг",
  upcoming: "впереди",
};

function Step({
  step,
  className,
}: {
  step: MovingStep;
  className?: string;
}) {
  const body = (
    <>
      <span
        className={cn(
          "relative z-10 flex h-[var(--step-size)] w-[var(--step-size)] items-center justify-center rounded-full border-2",
          circleStyles[step.status],
        )}
      >
        {step.status === "done" ? (
          <CheckIcon className="h-[26px] w-[26px]" />
        ) : (
          <span className="text-[19px] font-semibold leading-none">
            {step.number}
          </span>
        )}
      </span>
      <span
        className={cn(
          "mt-[2px] text-[length:var(--text-step)] font-semibold leading-none",
          labelStyles[step.status],
        )}
      >
        {step.label}
      </span>
    </>
  );

  const stepClassName = cn(
    "flex flex-col items-center rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary",
    className,
  );
  const ariaLabel = `Шаг ${step.number}, ${step.label}, ${statusLabels[step.status]}`;

  if (step.href) {
    return (
      <Link
        href={step.href}
        className={stepClassName}
        aria-label={ariaLabel}
        aria-current="step"
      >
        {body}
      </Link>
    );
  }

  return (
    <div className={stepClassName} aria-label={ariaLabel}>
      {body}
    </div>
  );
}

export function MovingPath() {
  return (
    <div className="moving-path" role="list" aria-label="Шаги переезда">
      <div className="moving-row" role="presentation">
        <Step step={movingSteps[0]} />
        <Step step={movingSteps[1]} />
        <Step step={movingSteps[2]} />
      </div>

      <div className="moving-row" role="presentation">
        <span className="moving-connector moving-connector--right" aria-hidden />
        <Step step={movingSteps[3]} className="col-start-3 row-start-1" />
        <Step step={movingSteps[4]} className="col-start-2 row-start-1" />
        <Step step={movingSteps[5]} className="col-start-1 row-start-1" />
      </div>

      <div className="moving-row moving-row--single" role="presentation">
        <span className="moving-connector moving-connector--left" aria-hidden />
        <Step step={movingSteps[6]} className="col-start-1 row-start-1" />
      </div>
    </div>
  );
}
