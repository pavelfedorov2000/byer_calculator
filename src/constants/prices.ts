import type { DEVIATION_TIERS, TExtraCalc, TObjectPurpose, TStuType } from '.';
import type { TNullable } from '@typings';

type TNumbersLike<T extends readonly unknown[]> = { readonly [K in keyof T]: number };

/** One price per deviations tier, same length as `DEVIATION_TIERS`. */
export type TTierPrices = TNumbersLike<typeof DEVIATION_TIERS>;

/** Price of an extra calculation; `null` — not available for this object. */
export type TExtraPrice = TNullable<number>;

export type TObjectPrices = {
  stu: Record<TStuType, TTierPrices>;
  extras: Record<TExtraCalc, TExtraPrice>;
};

/** Tier price sets shared by several objects. */
const TIERS = {
  fireBase: [1_200_000, 1_500_000, 1_700_000, 2_000_000, 2_500_000],
  fireLarge: [1_400_000, 1_700_000, 2_100_000, 2_400_000, 2_700_000],
  fireComplex: [1_700_000, 2_500_000, 3_000_000, 4_000_000, 7_000_000],
  networkBase: [1_500_000, 1_700_000, 2_000_000, 2_500_000, 3_000_000],
  networkLarge: [1_700_000, 2_000_000, 2_500_000, 3_000_000, 3_500_000],
  networkComplex: [2_000_000, 2_500_000, 2_700_000, 3_000_000, 3_500_000],
} as const satisfies Record<string, TTierPrices>;

const NETWORK_EXTRAS_BASE = { constructive: 800_000, transport: 600_000, science: 500_000 } as const;

export const PRICES: Record<TObjectPurpose, TObjectPrices> = {
  residential: {
    stu: { fire: TIERS.fireBase, network: TIERS.networkBase, safety: TIERS.networkBase },
    extras: { plan: 450_000, risk: 250_000, mcs: 500_000, ...NETWORK_EXTRAS_BASE, industrialRisk: 0 },
  },
  mall: {
    stu: { fire: TIERS.fireLarge, network: TIERS.networkLarge, safety: TIERS.networkLarge },
    extras: { plan: 450_000, risk: 250_000, mcs: 500_000, ...NETWORK_EXTRAS_BASE, industrialRisk: 0 },
  },
  office: {
    stu: { fire: TIERS.fireBase, network: TIERS.networkLarge, safety: TIERS.networkLarge },
    extras: { plan: 450_000, risk: 450_000, mcs: 500_000, ...NETWORK_EXTRAS_BASE, industrialRisk: 0 },
  },
  sports: {
    stu: { fire: TIERS.fireLarge, network: TIERS.networkLarge, safety: TIERS.networkLarge },
    extras: { plan: 450_000, risk: 450_000, mcs: 500_000, ...NETWORK_EXTRAS_BASE, industrialRisk: 0 },
  },
  industrial: {
    stu: { fire: TIERS.fireBase, network: TIERS.networkBase, safety: TIERS.networkBase },
    extras: { plan: 450_000, risk: 450_000, mcs: 500_000, ...NETWORK_EXTRAS_BASE, industrialRisk: 950_000 },
  },
  warehouse: {
    stu: { fire: TIERS.fireBase, network: TIERS.networkBase, safety: TIERS.networkBase },
    extras: { plan: 450_000, risk: 450_000, mcs: 500_000, ...NETWORK_EXTRAS_BASE, industrialRisk: 0 },
  },
  transport: {
    stu: { fire: TIERS.fireBase, network: TIERS.networkBase, safety: TIERS.networkBase },
    extras: { plan: 450_000, risk: 450_000, mcs: 500_000, ...NETWORK_EXTRAS_BASE, industrialRisk: 0 },
  },
  metro: {
    stu: { fire: TIERS.fireComplex, network: TIERS.networkComplex, safety: TIERS.networkComplex },
    extras: {
      plan: 750_000,
      risk: 750_000,
      mcs: 900_000,
      constructive: 1_100_000,
      transport: 800_000,
      science: 800_000,
      industrialRisk: 950_000,
    },
  },
  oilGas: {
    stu: { fire: TIERS.fireComplex, network: TIERS.networkComplex, safety: TIERS.networkComplex },
    extras: {
      plan: 750_000,
      risk: 750_000,
      mcs: 800_000,
      constructive: null,
      transport: null,
      science: null,
      industrialRisk: 950_000,
    },
  },
};
