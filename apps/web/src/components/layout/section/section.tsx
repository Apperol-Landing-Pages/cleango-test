import type { ComponentProps, ReactNode } from 'react';
import { cx } from '@/lib/class-names';
import { Container } from '../container/container';
import styles from './section.module.css';

export function Section({
  title,
  id,
  children,
  className,
  ...props
}: Omit<ComponentProps<'section'>, 'title' | 'id'> & {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      {...props}
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cx(styles.section, className)}
    >
      <Container>
        <h2 id={`${id}-heading`} className={styles.heading}>
          {title}
        </h2>
        {children}
      </Container>
    </section>
  );
}
