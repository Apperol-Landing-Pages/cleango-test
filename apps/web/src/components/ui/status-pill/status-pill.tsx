import type { ReactNode } from 'react';
import { cx } from '@/lib/class-names';
import styles from './status-pill.module.css';

export function StatusPill({
  tone = 'neutral',
  size = 'md',
  children,
}: {
  tone?: 'success' | 'neutral' | 'subtle' | 'warning' | 'error';
  size?: 'sm' | 'md';
  children: ReactNode;
}) {
  return (
    <span className={cx(styles.pill, styles[tone], styles[size])}>
      {children}
    </span>
  );
}
