export * from './prices';
export { TEXTS } from './texts';

export const OBJECT_PURPOSES = [
  'residential',
  'mall',
  'office',
  'sports',
  'industrial',
  'warehouse',
  'transport',
  'metro',
  'oilGas',
] as const;
export type TObjectPurpose = (typeof OBJECT_PURPOSES)[number];

export const STU_TYPES = ['fire', 'network', 'safety'] as const;
export type TStuType = (typeof STU_TYPES)[number];

/** Extra calculations available for each STU type. */
export const EXTRA_CALCS = {
  fire: ['plan', 'risk', 'mcs'],
  network: ['constructive', 'transport', 'science'],
  safety: ['industrialRisk'],
} as const satisfies Record<TStuType, readonly string[]>;
export type TExtraCalc = (typeof EXTRA_CALCS)[TStuType][number];

/** `markGap` — min/max labels are hidden when the value is this close, so they don't overlap it. */
export const DEVIATIONS = { min: 1, max: 20, step: 1, initial: 3, markGap: 1 } as const;

/** Upper bound (inclusive) of each deviations tier. STU prices are set per tier. */
export const DEVIATION_TIERS = [1, 5, 9, 15, 20] as const;

/** Multiplier for the price with VAT (20 %). */
export const VAT_RATE = 1.2;

export const LOCALE = 'ru-RU';

export const SPECIAL_CHARS = {
  empty: '',
  space: ' ',
} as const;
