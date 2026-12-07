import { SPECIAL_CHARS, TEXTS } from '@constants';
import type { TNullable } from '@typings';
import { getIsKeyOf } from '@utils';
import './Select.scss';

const mainClass = 'select';

type TSelectProps<T extends string> = {
  name: string;
  value: TNullable<T>;
  options: Record<T, string>;
  ariaLabel: string;
  onChange: (value: TNullable<T>) => void;
};

/** Native select with a «Не выбрано» option that maps to `null`. */
export function Select<T extends string>({ name, value, options, ariaLabel, onChange }: TSelectProps<T>) {
  return (
    <select
      className={mainClass}
      name={name}
      aria-label={ariaLabel}
      value={value ?? SPECIAL_CHARS.empty}
      onChange={({ target }) => onChange(getIsKeyOf(options, target.value) ? target.value : null)}
    >
      <option value={SPECIAL_CHARS.empty}>{TEXTS.notSelected}</option>
      {(Object.entries(options) as [T, string][]).map(([key, label]) => (
        <option key={key} value={key}>
          {label}
        </option>
      ))}
    </select>
  );
}
