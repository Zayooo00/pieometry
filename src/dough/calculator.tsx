'use client';

import { useMemo, useState } from 'react';
import { Form } from '@/dough/form';
import { Results } from '@/dough/results';
import { calculateDough, type DoughInputs } from '@/dough/dough';

const DEFAULT_INPUTS: DoughInputs = {
  doughBalls: 6,
  flourPerBall: 125,
  hydrationPercent: 66,
  proofingHours: 6,
};

export function Calculator() {
  const [inputs, setInputs] = useState<DoughInputs>(DEFAULT_INPUTS);
  const calculation = useMemo(() => calculateDough(inputs), [inputs]);

  return (
    <section className="grid grid-cols-1 gap-8 md:grid-cols-2">
      <Form inputs={inputs} onChange={setInputs} />
      <Results calculation={calculation} />
    </section>
  );
}
