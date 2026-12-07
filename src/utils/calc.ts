import {
  DEVIATION_TIERS,
  EXTRA_CALCS,
  PRICES,
  type TExtraCalc,
  type TObjectPurpose,
  type TStuType,
  VAT_RATE,
} from '@constants';

export type TCalcInput = {
  purpose: TObjectPurpose;
  stuType: TStuType;
  deviations: number;
  extras: readonly TExtraCalc[];
  isWithVat: boolean;
};

/** Index of the deviations tier; values above the last tier fall into the last one. */
export function getTierIndex(deviations: number): number {
  const index = DEVIATION_TIERS.findIndex((max) => deviations <= max);
  return index < 0 ? DEVIATION_TIERS.length - 1 : index;
}

export function getStuPrice(purpose: TObjectPurpose, stuType: TStuType, deviations: number): number {
  return PRICES[purpose].stu[stuType][getTierIndex(deviations)];
}

/** Extra calculations of the STU type that are available for the object. */
export function getAvailableExtras(purpose: TObjectPurpose, stuType: TStuType): TExtraCalc[] {
  return EXTRA_CALCS[stuType].filter((calc) => PRICES[purpose].extras[calc] !== null);
}

export function getExtrasSum(purpose: TObjectPurpose, extras: readonly TExtraCalc[]): number {
  return extras.reduce((sum, calc) => sum + (PRICES[purpose].extras[calc] ?? 0), 0);
}

/** Total cost in rubles: STU price for the deviations tier + selected extras, optionally with VAT. */
export function calculateCost({ purpose, stuType, deviations, extras, isWithVat }: TCalcInput): number {
  const base = getStuPrice(purpose, stuType, deviations) + getExtrasSum(purpose, extras);
  return Math.round(isWithVat ? base * VAT_RATE : base);
}
