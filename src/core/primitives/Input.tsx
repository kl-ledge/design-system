import type { ComponentPropsWithRef } from 'react';
import './Input.css';

export function Input({ invalid, className, ...rest }: ComponentPropsWithRef<'input'> & { invalid?: boolean }) {
  return <input {...rest} className={className ? `ds-input ${className}` : 'ds-input'} aria-invalid={invalid ? true : undefined} />;
}
