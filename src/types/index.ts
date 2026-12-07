export type TNullable<T> = T | null;

/** Falsy values are skipped, so a modifier can be passed conditionally: `[isActive && 'active']`. */
export type TClassNameValue = string | false | null | undefined;

/** BEM modifiers of a block: `mods={['range']}` → `block--range`. */
export type TPropsMods = readonly TClassNameValue[];
