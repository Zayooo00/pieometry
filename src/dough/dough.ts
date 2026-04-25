export type ProofingPlace = 'room' | 'fridge';

export interface DoughInputs {
  doughBalls: number;
  flourPerBall: number;
  hydrationPercent: number;
  proofingHours: number;
}

export interface YeastBreakdown {
  fresh: number;
  dry: number;
  instant: number;
}

export interface DoughBreakdown {
  flour: number;
  water: number;
  salt: number;
  yeast: YeastBreakdown;
  total: number;
}

export interface DoughCalculation {
  proofing: { place: ProofingPlace; hours: number };
  doughBalls: number;
  perBall: DoughBreakdown;
  whole: DoughBreakdown;
}

const FRIDGE_THRESHOLD_HOURS = 12;
const SALT_RATIO_OF_FLOUR = 0.025;

const FRESH_YEAST_HOUR_CONSTANT_BY_PLACE: Record<ProofingPlace, number> = {
  room: 0.018,
  fridge: 0.072,
};

const DRY_TO_FRESH_YEAST_RATIO = 0.33;
const INSTANT_TO_FRESH_YEAST_RATIO = 0.25;

function pickProofingPlace(hours: number): ProofingPlace {
  if (hours < FRIDGE_THRESHOLD_HOURS) {
    return 'room';
  }
  return 'fridge';
}

function freshYeastRatio(hours: number, place: ProofingPlace): number {
  return FRESH_YEAST_HOUR_CONSTANT_BY_PLACE[place] / hours;
}

function buildYeastBreakdown(flour: number, freshRatio: number): YeastBreakdown {
  const fresh = flour * freshRatio;
  return {
    fresh,
    dry: fresh * DRY_TO_FRESH_YEAST_RATIO,
    instant: fresh * INSTANT_TO_FRESH_YEAST_RATIO,
  };
}

function scaleYeast(yeast: YeastBreakdown, factor: number): YeastBreakdown {
  return {
    fresh: yeast.fresh * factor,
    dry: yeast.dry * factor,
    instant: yeast.instant * factor,
  };
}

function scaleBreakdown(breakdown: DoughBreakdown, factor: number): DoughBreakdown {
  return {
    flour: breakdown.flour * factor,
    water: breakdown.water * factor,
    salt: breakdown.salt * factor,
    yeast: scaleYeast(breakdown.yeast, factor),
    total: breakdown.total * factor,
  };
}

export function calculateDough(inputs: DoughInputs): DoughCalculation {
  const { doughBalls, flourPerBall, hydrationPercent, proofingHours } = inputs;
  const place = pickProofingPlace(proofingHours);
  const freshRatio = freshYeastRatio(proofingHours, place);

  const water = flourPerBall * (hydrationPercent / 100);
  const salt = flourPerBall * SALT_RATIO_OF_FLOUR;
  const yeast = buildYeastBreakdown(flourPerBall, freshRatio);

  const perBall: DoughBreakdown = {
    flour: flourPerBall,
    water,
    salt,
    yeast,
    total: flourPerBall + water + salt + yeast.fresh,
  };

  return {
    proofing: { place, hours: proofingHours },
    doughBalls,
    perBall,
    whole: scaleBreakdown(perBall, doughBalls),
  };
}
