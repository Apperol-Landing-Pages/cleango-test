import type { ReactNode } from 'react';
import { cx } from '@/lib/class-names';
import styles from './alert.module.css';

export function Alert({
  title,
  children,
  tone = 'info',
  announce = false,
}: {
  title: string;
  children: ReactNode;
  tone?: 'info' | 'success' | 'warning' | 'error';
  announce?: boolean;
}) {
  return (
    <div
      role={announce ? (tone === 'error' ? 'alert' : 'status') : undefined}
      className={cx(styles.alert, styles[tone])}
    >
      <p className={styles.title}>{title}</p>
      <div>{children}</div>
    </div>
  );
}
