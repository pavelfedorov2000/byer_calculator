import type { TExtraCalc, TObjectPurpose, TStuType } from '.';
import texts from './texts.json';

/** UI texts live in texts.json; `satisfies` checks that option keys match the constants. */
export const TEXTS = texts satisfies {
  purpose: { options: Record<TObjectPurpose, string> };
  stuType: { options: Record<TStuType, string> };
  extras: { options: Record<TExtraCalc, string> };
};
