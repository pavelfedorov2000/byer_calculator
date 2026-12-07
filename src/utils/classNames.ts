import type { TClassNameValue, TPropsMods } from '@typings';

/** Joins class names, skipping falsy values; nested arrays (e.g. from `getClassNameByMods`) are flattened. */
export const cn = (...classNames: (TClassNameValue | readonly TClassNameValue[])[]) =>
  classNames.flat().filter(Boolean).join(' ');

/** BEM modifier classes: `getClassNameByMods('block', ['range'])` → `['block--range']`. */
export const getClassNameByMods = (className: string, mods: TPropsMods = []) =>
  mods.filter(Boolean).map((mod) => `${className}--${mod}`);
