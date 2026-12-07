import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@utils';
import './Button.scss';

const mainClass = 'btn';

type TButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

/** Base UI button. Defaults to `type="button"`; extra classes are appended to `.btn`. */
export function Button({ className, type = 'button', ...props }: TButtonProps) {
  return <button className={cn(mainClass, className)} type={type} {...props} />;
}
