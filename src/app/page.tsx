'use client';

import { useMemo, useState } from 'react';
import { calculateDough, round5 } from '@/lib/calculator';

export default function Home() {
  const [doughBalls, setDoughBalls] = useState(6);
  const [flour, setFlour] = useState(125);
  const [hydration, setHydration] = useState(66);
  const [proofingTime, setProofingTime] = useState(6);

  const result = useMemo(
    () => calculateDough({ doughBalls, flour, hydration, proofingTime }),
    [doughBalls, flour, hydration, proofingTime],
  );

  return (
    <div className="min-h-full flex-1 px-4 py-10 font-sans">
      <main className="mx-auto flex w-full max-w-4xl flex-col gap-8">
        <header className="flex flex-col gap-2">
          <h1 className="text-4xl font-semibold tracking-tight">pieometry</h1>
          <p className="text-ink-muted">
            A pizza dough calculator. Enter your batch and get exact gram amounts per ball and for
            the whole dough.
          </p>
        </header>

        <section className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <Form
            doughBalls={doughBalls}
            flour={flour}
            hydration={hydration}
            proofingTime={proofingTime}
            onDoughBallsChange={setDoughBalls}
            onFlourChange={setFlour}
            onHydrationChange={setHydration}
            onProofingTimeChange={setProofingTime}
          />

          <Results result={result} />
        </section>
      </main>
    </div>
  );
}

interface FormProps {
  doughBalls: number;
  flour: number;
  hydration: number;
  proofingTime: number;
  onDoughBallsChange: (v: number) => void;
  onFlourChange: (v: number) => void;
  onHydrationChange: (v: number) => void;
  onProofingTimeChange: (v: number) => void;
}

function Form({
  doughBalls,
  flour,
  hydration,
  proofingTime,
  onDoughBallsChange,
  onFlourChange,
  onHydrationChange,
  onProofingTimeChange,
}: FormProps) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-line bg-card p-6">
      <h2 className="text-lg font-semibold">Ingredients</h2>

      <Stepper
        label="Dough balls"
        value={doughBalls}
        onChange={onDoughBallsChange}
        min={1}
        step={1}
      />
      <Stepper
        label="Flour per ball (g)"
        value={flour}
        onChange={onFlourChange}
        min={1}
        step={5}
      />
      <Stepper
        label="Hydration (%)"
        value={hydration}
        onChange={onHydrationChange}
        min={40}
        max={100}
        step={1}
      />
      <Stepper
        label="Proofing time (hours)"
        value={proofingTime}
        onChange={onProofingTimeChange}
        min={1}
        step={1}
      />
    </div>
  );
}

interface StepperProps {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
}

function Stepper({ label, value, onChange, min, max, step = 1 }: StepperProps) {
  const clamp = (n: number) => {
    if (min !== undefined && n < min) {
      return min;
    }
    if (max !== undefined && n > max) {
      return max;
    }
    return n;
  };

  const decrement = () => onChange(clamp(value - step));
  const increment = () => onChange(clamp(value + step));
  const atMin = min !== undefined && value <= min;
  const atMax = max !== undefined && value >= max;

  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-ink-muted">{label}</span>
      <div className="flex items-stretch overflow-hidden rounded-lg border border-line bg-card focus-within:border-accent">
        <button
          type="button"
          onClick={decrement}
          disabled={atMin}
          aria-label={`Decrease ${label}`}
          className="flex w-10 items-center justify-center border-r border-line text-lg text-ink-muted transition-colors hover:bg-card-muted hover:text-ink disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-card disabled:hover:text-ink-muted"
        >
          −
        </button>
        <input
          type="number"
          value={value}
          min={min}
          max={max}
          step={step}
          onChange={(e) => {
            const next = Number(e.target.value);
            if (Number.isFinite(next)) {
              onChange(clamp(next));
            }
          }}
          className="flex-1 bg-transparent px-3 py-2 text-center text-base text-ink outline-none"
        />
        <button
          type="button"
          onClick={increment}
          disabled={atMax}
          aria-label={`Increase ${label}`}
          className="flex w-10 items-center justify-center border-l border-line text-lg text-ink-muted transition-colors hover:bg-card-muted hover:text-ink disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-card disabled:hover:text-ink-muted"
        >
          +
        </button>
      </div>
    </label>
  );
}

interface ResultsProps {
  // Friend's calculator returns `any` — we keep that shape here on purpose.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  result: any;
}

function Results({ result }: ResultsProps) {
  return (
    <div className="flex flex-col gap-6 rounded-2xl border border-line bg-card p-6">
      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-semibold">Proofing</h2>
        <p className="text-ink-muted">
          {result.proofingTime} h at <span className="font-medium text-ink">{result.proofingPlace}</span>{' '}
          temperature
        </p>
      </div>

      <Breakdown
        title={`Per ball (ball size: ${round5(result.ballSize)} g)`}
        rows={[
          { label: 'Flour', value: result.flourAmount },
          { label: 'Water', value: result.waterAmount },
          { label: 'Salt', value: result.saltAmount },
          { label: 'Fresh yeast', value: result.yeastPerBall.fresh },
          { label: 'Dry yeast', value: result.yeastPerBall.dry },
          { label: 'Instant yeast', value: result.yeastPerBall.instant },
        ]}
      />

      <Breakdown
        title={`Whole dough (total: ${round5(result.ballSize * result.doughBalls)} g)`}
        rows={[
          { label: 'Flour', value: result.totalFlourAmount },
          { label: 'Water', value: result.totalWaterAmount },
          { label: 'Salt', value: result.totalSaltAmount },
          { label: 'Fresh yeast', value: result.totalYeast.fresh },
          { label: 'Dry yeast', value: result.totalYeast.dry },
          { label: 'Instant yeast', value: result.totalYeast.instant },
        ]}
      />
    </div>
  );
}

interface BreakdownProps {
  title: string;
  rows: { label: string; value: number }[];
}

function Breakdown({ title, rows }: BreakdownProps) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-sm font-semibold uppercase tracking-wide text-ink-muted">{title}</h3>
      <ul className="flex flex-col gap-1">
        {rows.map((row) => (
          <li
            key={row.label}
            className="flex items-baseline justify-between border-b border-dashed border-line py-1 text-sm last:border-b-0"
          >
            <span className="text-ink">{row.label}</span>
            <span className="font-mono tabular-nums">{round5(row.value)} g</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
