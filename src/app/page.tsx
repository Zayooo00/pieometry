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
    <div className="min-h-full flex-1 bg-zinc-50 px-4 py-10 font-sans text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      <main className="mx-auto flex w-full max-w-4xl flex-col gap-8">
        <header className="flex flex-col gap-2">
          <h1 className="text-4xl font-semibold tracking-tight">pieometry</h1>
          <p className="text-zinc-600 dark:text-zinc-400">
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
    <div className="flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
      <h2 className="text-lg font-semibold">Ingredients</h2>

      <NumberInput
        label="Dough balls"
        value={doughBalls}
        onChange={onDoughBallsChange}
        min={1}
        step={1}
      />
      <NumberInput
        label="Flour per ball (g)"
        value={flour}
        onChange={onFlourChange}
        min={1}
        step={5}
      />
      <NumberInput
        label="Hydration (%)"
        value={hydration}
        onChange={onHydrationChange}
        min={40}
        max={100}
        step={1}
      />
      <NumberInput
        label="Proofing time (hours)"
        value={proofingTime}
        onChange={onProofingTimeChange}
        min={1}
        step={1}
      />
    </div>
  );
}

interface NumberInputProps {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
}

function NumberInput({ label, value, onChange, min, max, step }: NumberInputProps) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">{label}</span>
      <input
        type="number"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => {
          const next = Number(e.target.value);
          if (Number.isFinite(next)) {
            onChange(next);
          }
        }}
        className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-base outline-none focus:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:focus:border-zinc-50"
      />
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
    <div className="flex flex-col gap-6 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-semibold">Proofing</h2>
        <p className="text-zinc-600 dark:text-zinc-400">
          {result.proofingTime} h at{' '}
          <span className="font-medium">{result.proofingPlace}</span> temperature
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
      <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
        {title}
      </h3>
      <ul className="flex flex-col gap-1">
        {rows.map((row) => (
          <li
            key={row.label}
            className="flex items-baseline justify-between border-b border-dashed border-zinc-200 py-1 text-sm last:border-b-0 dark:border-zinc-800"
          >
            <span className="text-zinc-700 dark:text-zinc-300">{row.label}</span>
            <span className="font-mono tabular-nums">{round5(row.value)} g</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
