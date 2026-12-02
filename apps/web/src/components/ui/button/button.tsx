import type { ComponentProps, ReactNode } from 'react';
import { AppLink } from '../link/app-link';
import { cx } from '@/lib/class-names';
import { Spinner } from '../spinner/spinner';
import styles from './button.module.css';

type Appearance = {
  variant?: 'primary' | 'secondary' | 'danger' | 'danger-solid' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
};

export type ButtonProps = ComponentProps<'button'> &
  Appearance & { pending?: boolean; pendingLabel?: string };

export function Button({
  variant = 'primary',
  size = 'md',
  pending = false,
  pendingLabel,
  disabled,
  type = 'button',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || pending}
      aria-busy={pending || undefined}
      data-pending={pending || undefined}
      className={cx(styles.button, styles[variant], styles[size], className)}
    >
      <span className={styles.content}>{children}</span>
      {pending && (
        <span className={styles.progress} aria-hidden="true">
          <Spinner />
          {pendingLabel}
        </span>
      )}
    </button>
  );
}

export function LinkButton({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ComponentProps<typeof AppLink> & Appearance) {
  return (
    <AppLink
      {...props}
      className={cx(styles.button, styles[variant], styles[size], className)}
    >
      {children}
    </AppLink>
  );
}

export function IconButton({
  label,
  children,
  className,
  ...props
}: Omit<ButtonProps, 'children' | 'aria-label'> & {
  label: string;
  children: ReactNode;
}) {
  return (
    <Button
      {...props}
      aria-label={label}
      title={label}
      className={cx(styles.icon, className)}
    >
      {children}
    </Button>
  );
}
