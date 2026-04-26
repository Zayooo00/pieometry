'use client';

import { useState } from 'react';
import { cn } from '@/lib/cn';

interface StepperProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
}

interface StepButtonProps {
  onClick: () => void;
  disabled: boolean;
  ariaLabel: string;
  className?: string;
  children: React.ReactNode;
}

function StepButton({ onClick, disabled, ariaLabel, className, children }: StepButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={cn('flex w-10 shrink-0 select-none items-center justify-center border-line text-lg text-ink-muted transition-colors hover:bg-card-muted hover:text-ink disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-card disabled:hover:text-ink-muted', className)}
    >
      {children}
    </button>
  );
}

export function Stepper({ label, value, onChange, min, max, step = 1 }: StepperProps) {
  const [draft, setDraft] = useState<string | null>(null);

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

  const handleChange = (raw: string) => {
    const next = Number(raw);
    if (raw.trim() !== '' && Number.isFinite(next)) {
      setDraft(null);
      onChange(next);
    } else {
      setDraft(raw);
    }
  };

  const handleBlur = () => {
    setDraft(null);
    onChange(clamp(value));
  };

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={label} className="text-sm font-medium text-ink-muted">{label}</label>
      <div className="flex items-stretch overflow-hidden rounded-lg border border-line bg-card focus-within:border-accent">
        <StepButton
          onClick={() => onChange(clamp(value - step))}
          disabled={atMin}
          ariaLabel={`Decrease ${label}`}
          className="border-r"
        >
          −
        </StepButton>
        <input
          id={label}
          type="number"
          value={draft ?? value}
          min={min}
          max={max}
          step={step}
          onChange={(event) => handleChange(event.target.value)}
          onBlur={handleBlur}
          className="w-full min-w-0 flex-1 bg-transparent px-3 py-2 text-center text-base text-ink outline-none"
        />
        <StepButton
          onClick={() => onChange(clamp(value + step))}
          disabled={atMax}
          ariaLabel={`Increase ${label}`}
          className="border-l"
        >
          +
        </StepButton>
      </div>
    </div>
  );
}
