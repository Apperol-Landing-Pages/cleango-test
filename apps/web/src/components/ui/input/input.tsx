import type { ComponentProps } from 'react';
import { cx } from '@/lib/class-names';
import styles from './input.module.css';

export function Input({ className, ...props }: ComponentProps<'input'>) {
  return <input {...props} className={cx(styles.input, className)} />;
}

type FormFieldProps = Omit<
  ComponentProps<'input'>,
  'id' | 'aria-describedby' | 'aria-invalid'
> & {
  id: string;
  label: string;
  hint?: string;
  error?: string;
};

export function FormField({
  id,
  label,
  hint,
  error,
  ...props
}: FormFieldProps) {
  const describedBy =
    [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') ||
    undefined;
  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>
      <Input
        {...props}
        id={id}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={describedBy}
      />
      {hint && (
        <p id={`${id}-hint`} className={styles.hint}>
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
}
