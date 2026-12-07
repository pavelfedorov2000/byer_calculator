import { LOCALE, SPECIAL_CHARS, TEXTS } from '@constants';

const priceFormatter = new Intl.NumberFormat(LOCALE, { maximumFractionDigits: 0 });

/** 1440000 → "1 440 000 руб." */
export const formatPrice = (value: number) =>
  `${priceFormatter.format(value)}${SPECIAL_CHARS.space}${TEXTS.result.currency}`;
