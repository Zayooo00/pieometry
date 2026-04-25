'use client';

interface StepperProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
}

export function Stepper({ label, value, onChange, min, max, step = 1 }: StepperProps) {
  const clamp = (n: number): number => {
    if (min !== undefined && n < min) {
      return min;
    }
    if (max !== undefined && n > max) {
      return max;
    }
    return n;
  };

  const atMin = min !== undefined && value <= min;
  const atMax = max !== undefined && value >= max;

  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-ink-muted">{label}</span>
      <div className="flex items-stretch overflow-hidden rounded-lg border border-line bg-card focus-within:border-accent">
        <button
          type="button"
          onClick={() => onChange(clamp(value - step))}
          disabled={atMin}
          aria-label={`Decrease ${label}`}
          className="flex w-10 shrink-0 items-center justify-center border-r border-line text-lg text-ink-muted transition-colors hover:bg-card-muted hover:text-ink disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-card disabled:hover:text-ink-muted"
        >
          −
        </button>
        <input
          type="number"
          value={value}
          min={min}
          max={max}
          step={step}
          onChange={(event) => {
            const next = Number(event.target.value);
            if (Number.isFinite(next)) {
              onChange(clamp(next));
            }
          }}
          className="w-full min-w-0 flex-1 bg-transparent px-3 py-2 text-center text-base text-ink outline-none"
        />
        <button
          type="button"
          onClick={() => onChange(clamp(value + step))}
          disabled={atMax}
          aria-label={`Increase ${label}`}
          className="flex w-10 shrink-0 items-center justify-center border-l border-line text-lg text-ink-muted transition-colors hover:bg-card-muted hover:text-ink disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-card disabled:hover:text-ink-muted"
        >
          +
        </button>
      </div>
    </label>
  );
}
