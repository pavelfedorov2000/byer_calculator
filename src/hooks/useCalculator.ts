import { useState } from 'react';
import { DEVIATIONS, type TExtraCalc, type TObjectPurpose, type TStuType } from '@constants';
import { calculateCost, getAvailableExtras } from '@utils';
import type { TNullable } from '@typings';

export type TCalculatorState = {
  purpose: TNullable<TObjectPurpose>;
  stuType: TNullable<TStuType>;
  deviations: number;
  extras: TExtraCalc[];
  isWithVat: boolean;
};

const INITIAL_STATE: TCalculatorState = {
  purpose: null,
  stuType: null,
  deviations: DEVIATIONS.initial,
  extras: [],
  isWithVat: false,
};

/** Calculator form state. Any change resets the calculated cost until «Рассчитать» is pressed again. */
export function useCalculator() {
  const [state, setState] = useState<TCalculatorState>(INITIAL_STATE);
  const [cost, setCost] = useState<TNullable<number>>(null);

  const update = (getNext: (prev: TCalculatorState) => TCalculatorState) => {
    setState(getNext);
    setCost(null);
  };

  const { purpose, stuType } = state;
  const availableExtras = purpose && stuType ? getAvailableExtras(purpose, stuType) : [];
  const canCalculate = purpose !== null && stuType !== null;

  const setPurpose = (value: TNullable<TObjectPurpose>) =>
    update((prev) => ({
      ...prev,
      purpose: value,
      // Keep only extras that the new object still offers
      extras:
        value && prev.stuType
          ? prev.extras.filter((calc) => getAvailableExtras(value, prev.stuType!).includes(calc))
          : [],
    }));

  const setStuType = (value: TNullable<TStuType>) => update((prev) => ({ ...prev, stuType: value, extras: [] }));

  const setDeviations = (value: number) => update((prev) => ({ ...prev, deviations: value }));

  const toggleExtra = (calc: TExtraCalc) =>
    update((prev) => ({
      ...prev,
      extras: prev.extras.includes(calc) ? prev.extras.filter((item) => item !== calc) : [...prev.extras, calc],
    }));

  const setIsWithVat = (value: boolean) => update((prev) => ({ ...prev, isWithVat: value }));

  const calculate = () => {
    if (!purpose || !stuType) {
      return;
    }

    setCost(calculateCost({ ...state, purpose, stuType }));
  };

  return {
    state,
    cost,
    availableExtras,
    canCalculate,
    setPurpose,
    setStuType,
    setDeviations,
    toggleExtra,
    setIsWithVat,
    calculate,
  };
}
