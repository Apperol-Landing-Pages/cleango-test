import type { ComponentProps } from 'react';
import { cx } from '@/lib/class-names';
import styles from './container.module.css';

export function Container({ className, ...props }: ComponentProps<'div'>) {
  return <div {...props} className={cx(styles.container, className)} />;
}
