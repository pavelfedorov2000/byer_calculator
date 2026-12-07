import { TEXTS } from '@constants';
import { formatPrice } from '@utils';
import { Button } from '@components/ui';
import type { TNullable } from '@typings';
import './Result.scss';

type TResultProps = {
  /** Block of the parent form: elements get `${className}__calc-btn`, `__output`, `__small-text`. */
  className: string;
  cost: TNullable<number>;
  isDisabled: boolean;
  onCalculate: () => void;
};

export function Result({ className, cost, isDisabled, onCalculate }: TResultProps) {
  return (
    <>
      <Button className={`${className}__calc-btn`} disabled={isDisabled} onClick={onCalculate}>
        {TEXTS.result.calculate}
      </Button>

      <output className={`${className}__output`} aria-live="polite">
        {TEXTS.result.cost}
        <span>{cost !== null && formatPrice(cost)}</span>
      </output>

      <small className={`${className}__small-text`}>{TEXTS.result.note}</small>

      <Button type="submit" disabled={isDisabled}>
        {TEXTS.result.order}
      </Button>
    </>
  );
}
