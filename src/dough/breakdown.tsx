import type { DoughBreakdown } from '@/dough/dough';
import { formatGrams } from '@/dough/format';

interface BreakdownProps {
  title: string;
  breakdown: DoughBreakdown;
}

interface Row {
  label: string;
  value: number;
}

export function Breakdown({ title, breakdown }: BreakdownProps) {
  const rows: Row[] = [
    { label: 'Flour', value: breakdown.flour },
    { label: 'Water', value: breakdown.water },
    { label: 'Salt', value: breakdown.salt },
    { label: 'Fresh yeast', value: breakdown.yeast.fresh },
    { label: 'Dry yeast', value: breakdown.yeast.dry },
    { label: 'Instant yeast', value: breakdown.yeast.instant },
  ];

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
            <span className="font-mono tabular-nums">{formatGrams(row.value)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
