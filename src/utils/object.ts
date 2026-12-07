/** Type guard: `key` is an own key of `obj` (narrows a plain string to the object's key union). */
export const getIsKeyOf = <T extends object>(obj: T, key: PropertyKey): key is keyof T => Object.hasOwn(obj, key);
