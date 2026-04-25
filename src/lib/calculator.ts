// Original pizza dough calculation by Konrad's friend.
// Imported verbatim from his TypeScript playground so future improvements
// can be diffed against the source.

export interface PizzaIngredients {
  doughBalls: number;
  flour: number;
  hydration: number;
  proofingTime: number;
}

export interface YeastAmounts {
  fresh: number;
  dry: number;
  instant: number;
}

export function calculateYeast(
  flour: number,
  proofingTime: number,
  place: 'room' | 'fridge',
): YeastAmounts {
  // Room:  fresh = flour * (0.018 / hours)  (calibrated: 3h→0.75g, 6h→0.375g per 125g flour)
  // Fridge: fresh = flour * (0.072 / hours) (4× room constant, same relative scaling)
  const constant = place === 'room' ? 0.018 : 0.072;
  const freshYeastPercent = constant / proofingTime;

  return {
    fresh: flour * freshYeastPercent,
    dry: flour * freshYeastPercent * 0.33,
    instant: flour * freshYeastPercent * 0.25,
  };
}

export function calculateDough(
  ingredients: PizzaIngredients = { doughBalls: 6, flour: 125, hydration: 66, proofingTime: 6 },
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
): any {
  const proofingPlace = ingredients.proofingTime < 12 ? 'room' : 'fridge';
  const proofingTime = ingredients.proofingTime;
  const flourAmount = ingredients.flour;

  const waterAmount = (flourAmount * ingredients.hydration) / 100;
  const saltAmount = flourAmount * 0.025;
  const yeastPerBall = calculateYeast(flourAmount, proofingTime, proofingPlace);
  const ballSize = flourAmount + waterAmount + yeastPerBall.fresh + saltAmount;

  return {
    proofingPlace,
    proofingTime,
    flourAmount,
    waterAmount,
    saltAmount,
    ballSize,
    doughBalls: ingredients.doughBalls,
    yeastPerBall,
    totalFlourAmount: flourAmount * ingredients.doughBalls,
    totalWaterAmount: waterAmount * ingredients.doughBalls,
    totalSaltAmount: saltAmount * ingredients.doughBalls,
    totalYeast: {
      fresh: yeastPerBall.fresh * ingredients.doughBalls,
      dry: yeastPerBall.dry * ingredients.doughBalls,
      instant: yeastPerBall.instant * ingredients.doughBalls,
    },
  };
}

export const round5 = (n: number) => Math.round(n * 100000) / 100000;
