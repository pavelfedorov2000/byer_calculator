import { type TObjectPurpose, TEXTS } from '@constants';
import { FormItem, Select } from '@components/ui';
import type { TNullable } from '@typings';

type TPurposeFieldProps = {
  value: TNullable<TObjectPurpose>;
  onChange: (value: TNullable<TObjectPurpose>) => void;
};

export function PurposeField({ value, onChange }: TPurposeFieldProps) {
  return (
    <FormItem legend={TEXTS.purpose.legend}>
      <Select
        name="purpose"
        value={value}
        options={TEXTS.purpose.options}
        ariaLabel={TEXTS.purpose.legend}
        onChange={onChange}
      />
    </FormItem>
  );
}
