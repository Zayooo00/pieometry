import { Stepper } from '@/ui/stepper';
import type { DoughInputs } from '@/dough/dough';

interface FormProps {
  inputs: DoughInputs;
  onChange: (inputs: DoughInputs) => void;
}

export function Form({ inputs, onChange }: FormProps) {
  const update = <K extends keyof DoughInputs>(key: K, value: DoughInputs[K]) => {
    onChange({ ...inputs, [key]: value });
  };

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-line bg-card p-6">
      <h2 className="text-lg font-semibold">Ingredients</h2>

      <Stepper
        label="Dough balls"
        value={inputs.doughBalls}
        onChange={(v) => update('doughBalls', v)}
        min={1}
        step={1}
      />
      <Stepper
        label="Flour per ball (g)"
        value={inputs.flourPerBall}
        onChange={(v) => update('flourPerBall', v)}
        min={1}
        step={5}
      />
      <Stepper
        label="Hydration (%)"
        value={inputs.hydrationPercent}
        onChange={(v) => update('hydrationPercent', v)}
        min={40}
        max={100}
        step={1}
      />
      <Stepper
        label="Proofing time (hours)"
        value={inputs.proofingHours}
        onChange={(v) => update('proofingHours', v)}
        min={1}
        step={1}
      />
    </div>
  );
}
