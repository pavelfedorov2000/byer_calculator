import type { SubmitEvent } from 'react';
import { useCalculator } from '@hooks';
import { DeviationsField } from '@components/DeviationsField';
import { ExtrasField } from '@components/ExtrasField';
import { PurposeField } from '@components/PurposeField';
import { Result } from '@components/Result';
import { StuTypeField } from '@components/StuTypeField';
import { VatField } from '@components/VatField';
import './CalculatorForm.scss';

const mainClass = 'calculator-form';

export function CalculatorForm() {
  const {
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
  } = useCalculator();

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Sending the order to the backend will be here.
    console.log({ ...state, cost });
  };

  return (
    <form className={mainClass} onSubmit={handleSubmit}>
      <div className={`${mainClass}__fields`}>
        <PurposeField value={state.purpose} onChange={setPurpose} />
        <StuTypeField value={state.stuType} isDisabled={!state.purpose} onChange={setStuType} />
        <DeviationsField value={state.deviations} isDisabled={!canCalculate} onChange={setDeviations} />
        <ExtrasField available={availableExtras} selected={state.extras} onToggle={toggleExtra} />
        <VatField isWithVat={state.isWithVat} isDisabled={!canCalculate} onChange={setIsWithVat} />
      </div>
      <Result className={mainClass} cost={cost} isDisabled={!canCalculate} onCalculate={calculate} />
    </form>
  );
}
