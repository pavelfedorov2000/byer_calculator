import { type TStuType, TEXTS } from '@constants';
import { FormItem, Select } from '@components/ui';
import type { TNullable } from '@typings';

type TStuTypeFieldProps = {
  value: TNullable<TStuType>;
  isDisabled: boolean;
  onChange: (value: TNullable<TStuType>) => void;
};

export function StuTypeField({ value, isDisabled, onChange }: TStuTypeFieldProps) {
  return (
    <FormItem legend={TEXTS.stuType.legend} isDisabled={isDisabled}>
      <Select
        name="stuType"
        value={value}
        options={TEXTS.stuType.options}
        ariaLabel={TEXTS.stuType.legend}
        onChange={onChange}
      />
    </FormItem>
  );
}
