import type { ReactNode } from 'react';
import { cx } from '@/lib/class-names';
import styles from '../account.module.css';
import InfoIcon from '@/icons/generated/InfoIcon';

export function ResponsiveText({
  children,
  mobile,
}: {
  children: ReactNode;
  mobile?: ReactNode;
}) {
  if (!mobile) return children;
  return (
    <>
      <span className={styles.desktopCopy}>{children}</span>
      <span className={styles.mobileCopy}>{mobile}</span>
    </>
  );
}

export function PageHeading({
  title,
  children,
  mobileDescription,
}: {
  title: string;
  children: ReactNode;
  mobileDescription?: string;
}) {
  return (
    <header className={styles.pageHeading}>
      <h1>{title}</h1>
      <p>
        <ResponsiveText mobile={mobileDescription}>{children}</ResponsiveText>
      </p>
    </header>
  );
}

export function AccountSection({
  title,
  description,
  children,
  action,
  id,
  mobileDescription,
  count,
}: {
  title: string;
  description?: string;
  children: ReactNode;
  action?: ReactNode;
  id?: string;
  mobileDescription?: string;
  count?: number;
}) {
  return (
    <section className={styles.section} aria-label={title} id={id}>
      <div className={styles.sectionHeading}>
        <div>
          <h2>
            {title}
            {count !== undefined && (
              <span className={styles.sectionCount}>{count}</span>
            )}
          </h2>
          {description && (
            <p>
              <ResponsiveText mobile={mobileDescription}>
                {description}
              </ResponsiveText>
            </p>
          )}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

export function DetailRows({
  rows,
}: {
  rows: {
    label: string;
    value: ReactNode;
    tone?: 'success' | 'warning' | 'error';
    className?: string;
    mobileLabel?: string;
  }[];
}) {
  return (
    <dl className={styles.detailRows}>
      {rows.map((row) => (
        <div key={row.label} className={cx(styles.detailRow, row.className)}>
          <dt>
            <ResponsiveText mobile={row.mobileLabel}>
              {row.label}
            </ResponsiveText>
          </dt>
          <dd data-tone={row.tone}>{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function AccountNotice({
  title,
  children,
  tone = 'info',
}: {
  title: string;
  children: ReactNode;
  tone?: 'info' | 'success' | 'warning' | 'error';
}) {
  return (
    <aside className={styles.notice} data-tone={tone} aria-label={title}>
      {tone === 'warning' && <InfoIcon />}
      <div>
        <h3>{title}</h3>
        <div>{children}</div>
      </div>
    </aside>
  );
}

export function AccountFeedback({
  message,
  error = false,
}: {
  message: string | null;
  error?: boolean;
}) {
  return (
    <div
      className={styles.feedback}
      role={error ? 'alert' : 'status'}
      aria-live={error ? 'assertive' : 'polite'}
    >
      {message && <p data-tone={error ? 'error' : 'success'}>{message}</p>}
    </div>
  );
}
