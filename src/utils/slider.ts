import type { CSSProperties } from 'react';
import type { SliderProps } from 'rc-slider';

/** Edge labels sit inside the slider instead of being centered on its ends. */
const EDGE_MARK_STYLES = {
  min: { transform: 'none' },
  max: { transform: 'translateX(-100%)' },
} as const satisfies Record<string, CSSProperties>;

/** Min/max labels for rc-slider; a label is hidden when the current value is within `gap` of it. */
export function getEdgeMarks(value: number, min: number, max: number, gap: number): SliderProps['marks'] {
  const marks: NonNullable<SliderProps['marks']> = {};

  if (value - min > gap) {
    marks[min] = { label: min, style: EDGE_MARK_STYLES.min };
  }

  if (max - value > gap) {
    marks[max] = { label: max, style: EDGE_MARK_STYLES.max };
  }

  return marks;
}
