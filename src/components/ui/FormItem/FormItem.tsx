import type * as React from 'react';
import type { TPropsMods } from '@typings';
import { cn, getClassNameByMods } from '@utils';
import './FormItem.scss';

const mainClass = 'calculator-form__item';

type TFormItemProps = React.PropsWithChildren<{
  legend: string;
  isDisabled?: boolean;
  className?: string;
  mods?: TPropsMods;
}>;

/** Form group: `<fieldset>` with a visible `<legend>`. */
export function FormItem({ legend, isDisabled = false, className, mods, children }: TFormItemProps) {
  return (
    <fieldset className={cn(mainClass, className, getClassNameByMods(mainClass, mods))} disabled={isDisabled}>
      <legend className={`${mainClass}-title`}>{legend}</legend>
      {children}
    </fieldset>
  );
}
