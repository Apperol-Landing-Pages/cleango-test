'use client';

import { Button } from '@/components/ui/button/button';
import { StatusPill } from '@/components/ui/status-pill/status-pill';
import type { DialogAction, SubscriptionView } from '../account.types';
import {
  AccountNotice,
  DetailRows,
  PageHeading,
  ResponsiveText,
} from './account-primitives';
import styles from '../account.module.css';

const states = {
  active: { label: 'Active', tone: 'success' },
  cancelled: { label: 'Cancelled', tone: 'warning' },
  'payment-failed': { label: 'Payment issue', tone: 'error' },
  none: { label: 'Free', tone: 'neutral' },
} as const;

export function SubscriptionScreen({
  subscription,
  onAction,
  onPrimary,
  pending = false,
}: {
  subscription: SubscriptionView;
  onAction: (action: DialogAction, trigger: HTMLButtonElement) => void;
  onPrimary: (
    action: SubscriptionView['primaryAction']['action'],
    trigger: HTMLButtonElement,
  ) => void;
  pending?: boolean;
}) {
  const status = states[subscription.state];
  return (
    <div className={styles.screen}>
      <PageHeading title="Subscription">
        Your plan and renewal details.
      </PageHeading>
      <section
        className={styles.subscriptionCard}
        aria-label="Your subscription"
      >
        <div className={styles.planHeading}>
          <div>
            <StatusPill tone={status.tone} size="sm">
              {status.label}
            </StatusPill>
            <h2>{subscription.title}</h2>
            <p>
              <ResponsiveText
                mobile={subscription.description.replace(
                  'Weekly plan',
                  'Weekly',
                )}
              >
                {subscription.description}
              </ResponsiveText>
            </p>
          </div>
          {subscription.pricing && (
            <div className={styles.price}>
              <strong>{subscription.pricing.amount}</strong>
              <span>{subscription.pricing.interval}</span>
            </div>
          )}
        </div>
        <DetailRows rows={subscription.rows} />
        <div className={styles.actions}>
          <Button
            pending={pending}
            onClick={(e) =>
              onPrimary(subscription.primaryAction.action, e.currentTarget)
            }
          >
            {subscription.primaryAction.label}
          </Button>
          {subscription.canCancel &&
            subscription.source === 'web' &&
            subscription.accessUntil && (
              <Button
                variant="secondary"
                disabled={pending}
                onClick={(e) =>
                  onAction(
                    {
                      kind: 'cancel',
                      accessUntil: subscription.accessUntil!,
                    },
                    e.currentTarget,
                  )
                }
              >
                Cancel subscription
              </Button>
            )}
        </div>
      </section>
      <AccountNotice
        title={subscription.notice.title}
        tone={subscription.notice.tone}
      >
        {subscription.notice.body}
      </AccountNotice>
    </div>
  );
}
