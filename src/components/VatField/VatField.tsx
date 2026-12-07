import { TEXTS } from '@constants';
import { FormItem, Radio } from '@components/ui';

const mainClass = 'calculator-form';

type TVatFieldProps = {
  isWithVat: boolean;
  isDisabled: boolean;
  onChange: (isWithVat: boolean) => void;
};

export function VatField({ isWithVat, isDisabled, onChange }: TVatFieldProps) {
  return (
    <FormItem legend={TEXTS.vat.legend} isDisabled={isDisabled}>
      <div className={`${mainClass}__options`}>
        <Radio name="vat" value="without" label={TEXTS.vat.without} isChecked={!isWithVat} onChange={() => onChange(false)} />
        <Radio name="vat" value="with" label={TEXTS.vat.with} isChecked={isWithVat} onChange={() => onChange(true)} />
      </div>
    </FormItem>
  );
}
