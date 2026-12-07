import { type TExtraCalc, TEXTS } from '@constants';
import { Checkbox, FormItem } from '@components/ui';

const mainClass = 'calculator-form';

type TExtrasFieldProps = {
  available: readonly TExtraCalc[];
  selected: readonly TExtraCalc[];
  onToggle: (calc: TExtraCalc) => void;
};

/** Extra calculations for the chosen STU type. Hidden until there is something to choose. */
export function ExtrasField({ available, selected, onToggle }: TExtrasFieldProps) {
  if (!available.length) {
    return null;
  }

  return (
    <FormItem legend={TEXTS.extras.legend}>
      <div className={`${mainClass}__options`}>
        {available.map((calc) => (
          <Checkbox
            key={calc}
            name="extras"
            value={calc}
            label={TEXTS.extras.options[calc]}
            isChecked={selected.includes(calc)}
            onChange={() => onToggle(calc)}
          />
        ))}
      </div>
    </FormItem>
  );
}
