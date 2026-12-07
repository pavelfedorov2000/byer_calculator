import { cloneElement, type ReactElement } from 'react';
import Slider, { type SliderProps } from 'rc-slider';
import { DEVIATIONS, TEXTS } from '@constants';
import { getEdgeMarks } from '@utils';
import { FormItem } from '@components/ui';
import './DeviationsField.scss';

const mainClass = 'range';

type TDeviationsFieldProps = {
  value: number;
  isDisabled: boolean;
  onChange: (value: number) => void;
};

/** Shows the current value under the handle */
const renderHandle: SliderProps['handleRender'] = (node, { value }) =>
  cloneElement(node as ReactElement<{ children?: number }>, {}, <span className={`${mainClass}__value`}>{value}</span>);

export function DeviationsField({ value, isDisabled, onChange }: TDeviationsFieldProps) {
  return (
    <FormItem legend={TEXTS.deviations.legend} isDisabled={isDisabled} mods={['range']}>
      <Slider
        className={mainClass}
        min={DEVIATIONS.min}
        max={DEVIATIONS.max}
        step={DEVIATIONS.step}
        marks={getEdgeMarks(value, DEVIATIONS.min, DEVIATIONS.max, DEVIATIONS.markGap)}
        value={value}
        disabled={isDisabled}
        handleRender={renderHandle}
        onChange={(next) => onChange(next as number)}
        ariaLabelForHandle={TEXTS.deviations.legend}
      />
    </FormItem>
  );
}
