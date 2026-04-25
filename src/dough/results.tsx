import { Breakdown } from '@/dough/breakdown';
import type { DoughCalculation } from '@/dough/dough';
import { formatGrams } from '@/dough/format';

interface ResultsProps {
  calculation: DoughCalculation;
}

export function Results({ calculation }: ResultsProps) {
  return (
    <div className="flex flex-col gap-6 rounded-2xl border border-line bg-card p-6">
      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-semibold">Proofing</h2>
        <p className="text-ink-muted">
          {calculation.proofing.hours} h at{' '}
          <span className="font-medium text-ink">{calculation.proofing.place}</span> temperature
        </p>
      </div>

      <Breakdown
        title={`Per ball (ball size: ${formatGrams(calculation.perBall.total)})`}
        breakdown={calculation.perBall}
      />

      <Breakdown
        title={`Whole dough (total: ${formatGrams(calculation.whole.total)})`}
        breakdown={calculation.whole}
      />
    </div>
  );
}
