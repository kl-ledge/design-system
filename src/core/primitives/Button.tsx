import type { ComponentPropsWithRef } from 'react';
import './Button.css';

export type ButtonVariant = 'primary' | 'outline' | 'ghost' | 'secondary' | 'destructive';
export type ButtonSize = 'sm' | 'md' | 'icon';

/** Colours, hover and disabled states live in Button.css (`.ds-btn[data-variant]`), so `:hover` and `:disabled` apply. */
export function Button({
  variant = 'outline',
  size = 'md',
  type = 'button',
  className,
  children,
  ...rest
}: ComponentPropsWithRef<'button'> & { variant?: ButtonVariant; size?: ButtonSize }) {
  return (
    <button type={type} {...rest} className={className ? `ds-btn ${className}` : 'ds-btn'} data-variant={variant} data-size={size}>
      {children}
    </button>
  );
}
