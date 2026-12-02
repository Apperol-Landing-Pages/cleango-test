'use client';

import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { Button } from '@/components/ui/button/button';
import { StatusPill } from '@/components/ui/status-pill/status-pill';
import CardIcon from '@/icons/generated/CardIcon';
import PlusIcon from '@/icons/generated/PlusIcon';
import ReceiptIcon from '@/icons/generated/ReceiptIcon';
import CloseIcon from '@/icons/generated/CloseIcon';
import InfoIcon from '@/icons/generated/InfoIcon';
import type {
  DialogAction,
  PaymentMethodView,
  ReceiptView,
} from '../account.types';
import {
  AccountNotice,
  AccountSection,
  DetailRows,
  PageHeading,
  ResponsiveText,
} from './account-primitives';
import styles from '../account.module.css';

export type BillingScreenProps = {
  tab: 'methods' | 'history';
  onTab: (tab: 'methods' | 'history') => void;
  cards: PaymentMethodView[];
  receipts: ReceiptView[];
  nextCharge: { amount: string; date: string; method: string } | null;
  hasPremiumAccess: boolean;
  onAction: (action: DialogAction, trigger: HTMLButtonElement) => void;
  onSetDefault: (id: string) => void;
  onAddCard: () => void;
  onCancelAdd: () => void;
  onReceipt: (id: string, trigger: HTMLButtonElement) => void;
  onSubscribe: () => void;
  highlightedCardId?: string | null;
  onRefundPolicy: (trigger: HTMLButtonElement) => void;
  paymentForm?: ReactNode;
  pendingCardId?: string | null;
  hasMoreReceipts?: boolean;
  onMoreReceipts?: () => void;
  loadingReceipts?: boolean;
};

export function BillingScreen({
  tab,
  onTab,
  cards,
  receipts,
  nextCharge,
  hasPremiumAccess,
  onAction,
  onSetDefault,
  onAddCard,
  onCancelAdd,
  onReceipt,
  onSubscribe,
  highlightedCardId,
  onRefundPolicy,
  paymentForm,
  pendingCardId,
  hasMoreReceipts = false,
  onMoreReceipts,
  loadingReceipts = false,
}: BillingScreenProps) {
  const [editing, setEditing] = useState(false);
  const defaultCard = cards.find((card) => card.isDefault);
  const cardRows = useRef(new Map<string, HTMLLIElement>());
  const defaultChange = useRef<{
    id: string;
    trigger: HTMLButtonElement;
  } | null>(null);
  useLayoutEffect(() => {
    const change = defaultChange.current;
    if (!change || pendingCardId) return;
    const active = document.activeElement;
    // Don't steal focus if the user moved elsewhere during the operation.
    if (active === document.body || active === change.trigger) {
      const target = cards.find((card) => card.id === change.id)?.isDefault
        ? cardRows.current.get(change.id)
        : change.trigger;
      target?.focus({ preventScroll: true });
    }
    defaultChange.current = null;
  }, [cards, pendingCardId]);
  return (
    <div className={styles.screen}>
      <div>
        <PageHeading
          title="Billing"
          mobileDescription="Payment methods and receipts for website purchases."
        >
          Payment methods and receipts for subscriptions bought on our website.
        </PageHeading>
        <div
          className={styles.billingTabs}
          role="tablist"
          aria-label="Billing view"
        >
          {(['methods', 'history'] as const).map((value, index) => (
            <button
              key={value}
              type="button"
              id={`billing-tab-${value}`}
              role="tab"
              aria-selected={tab === value}
              tabIndex={tab === value ? 0 : -1}
              aria-controls={`billing-panel-${value}`}
              onClick={() => onTab(value)}
              onKeyDown={(e) => {
                if (
                  ['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)
                ) {
                  e.preventDefault();
                  const next =
                    e.key === 'Home'
                      ? 'methods'
                      : e.key === 'End'
                        ? 'history'
                        : index === 0
                          ? 'history'
                          : 'methods';
                  onTab(next);
                  document.getElementById(`billing-tab-${next}`)?.focus();
                }
              }}
            >
              {value === 'methods' ? <CardIcon /> : <ReceiptIcon />}
              {value === 'methods' ? 'Payment methods' : 'History'}
            </button>
          ))}
        </div>
      </div>
      <div
        role="tabpanel"
        id={`billing-panel-${tab}`}
        aria-labelledby={`billing-tab-${tab}`}
        className={styles.billingPanel}
      >
        {tab === 'methods' ? (
          <>
            <AccountSection
              title="Payment methods"
              action={
                cards.some((card) => card.canRemove) && (
                  <button
                    type="button"
                    className={styles.textButton}
                    onClick={() => setEditing((v) => !v)}
                  >
                    {editing ? 'Done' : 'Edit'}
                  </button>
                )
              }
            >
              <ul className={styles.paymentMethods}>
                {cards.map((card) => (
                  <li
                    key={card.id}
                    className={styles.paymentMethod}
                    data-highlighted={
                      card.id === highlightedCardId || undefined
                    }
                    data-removable={(editing && card.canRemove) || undefined}
                    tabIndex={-1}
                    aria-label={`${card.brand} ending ${card.last4}`}
                    ref={(node) => {
                      if (node) cardRows.current.set(card.id, node);
                      else cardRows.current.delete(card.id);
                    }}
                  >
                    <span className={styles.iconBox}>
                      <CardIcon />
                    </span>
                    <div className={styles.cardDetails}>
                      <strong>
                        {card.brand} •••• {card.last4}
                      </strong>
                      <div className={styles.cardMeta}>
                        <span aria-label={'Expires ' + card.expiry}>
                          <ResponsiveText mobile={'Exp. ' + card.expiry}>
                            {'Expires ' + card.expiry}
                          </ResponsiveText>
                        </span>
                        {card.isDefault ? (
                          <span className={styles.cardDefault}>
                            <StatusPill size="sm">Default</StatusPill>
                          </span>
                        ) : (
                          <Button
                            size="sm"
                            variant="ghost"
                            className={styles.setDefault}
                            pending={pendingCardId === card.id}
                            disabled={Boolean(pendingCardId)}
                            onClick={(e) => {
                              defaultChange.current = {
                                id: card.id,
                                trigger: e.currentTarget,
                              };
                              onSetDefault(card.id);
                            }}
                          >
                            Set as default
                          </Button>
                        )}
                      </div>
                    </div>
                    {editing && card.canRemove && (
                      <button
                        type="button"
                        className={styles.removeCard}
                        disabled={Boolean(pendingCardId)}
                        aria-label={
                          'Remove ' + card.brand + ' ending ' + card.last4
                        }
                        title={'Remove ' + card.brand + ' ending ' + card.last4}
                        onClick={(e) =>
                          onAction(
                            {
                              kind: 'remove-card',
                              card,
                              defaultCard: defaultCard
                                ? defaultCard.brand +
                                  ' •••• ' +
                                  defaultCard.last4
                                : 'your remaining payment method',
                            },
                            e.currentTarget,
                          )
                        }
                      >
                        <CloseIcon />
                      </button>
                    )}
                  </li>
                ))}
              </ul>
              {cards.length === 0 && (
                <p className={styles.empty}>No saved payment methods.</p>
              )}
              {paymentForm ? (
                <div className={styles.paymentForm}>
                  <h3>
                    <PlusIcon /> Add new card
                  </h3>
                  {paymentForm}
                  <Button variant="secondary" size="sm" onClick={onCancelAdd}>
                    Cancel
                  </Button>
                </div>
              ) : (
                <button
                  type="button"
                  className={styles.addCard}
                  onClick={onAddCard}
                >
                  <PlusIcon />
                  <span>
                    <strong>Add new card</strong>
                    <span>Visa · Mastercard · Amex</span>
                  </span>
                </button>
              )}
            </AccountSection>
            {nextCharge ? (
              <AccountSection title="Next charge">
                <DetailRows
                  rows={[
                    { label: 'Amount', value: nextCharge.amount },
                    { label: 'Date', value: nextCharge.date },
                    { label: 'Charged to', value: nextCharge.method },
                  ]}
                />
              </AccountSection>
            ) : (
              <AccountNotice title="No upcoming charge">
                You don’t have a scheduled website payment.
              </AccountNotice>
            )}
          </>
        ) : (
          <>
            {!hasPremiumAccess && (
              <aside
                className={styles.noSubscription}
                aria-label="No active subscription"
              >
                <InfoIcon />
                <div>
                  <h3>No active subscription</h3>
                  <p>To keep using HushVPN, start a new subscription.</p>
                </div>
                <Button size="sm" onClick={onSubscribe}>
                  Choose a plan
                </Button>
              </aside>
            )}
            <AccountSection
              title={hasPremiumAccess ? 'Payment history' : 'Transactions'}
              {...(!hasPremiumAccess ? { count: receipts.length } : {})}
            >
              {receipts.length === 0 ? (
                <p className={styles.empty}>
                  No payments yet. Your website receipts will appear here.
                </p>
              ) : (
                <div
                  className={styles.receiptScroll}
                  tabIndex={0}
                  role="region"
                  aria-label="Payment records"
                >
                  <table className={styles.receipts} role="table">
                    <caption className="sr-only">
                      Website payments and receipts
                    </caption>
                    <thead role="rowgroup">
                      <tr role="row">
                        <th role="columnheader" scope="col">
                          Date
                        </th>
                        <th role="columnheader" scope="col">
                          Description
                        </th>
                        <th role="columnheader" scope="col">
                          Amount
                        </th>
                        <th role="columnheader" scope="col">
                          Status
                        </th>
                        <th role="columnheader" scope="col">
                          <span className="sr-only">Receipt</span>
                        </th>
                      </tr>
                    </thead>
                    <tbody role="rowgroup">
                      {receipts.map((receipt) => (
                        <tr key={receipt.id} role="row">
                          <td role="cell">{receipt.date}</td>
                          <td role="cell">{receipt.description}</td>
                          <td role="cell">{receipt.amount}</td>
                          <td role="cell">
                            <StatusPill
                              size="sm"
                              tone={
                                receipt.status === 'Paid'
                                  ? 'success'
                                  : 'neutral'
                              }
                            >
                              {receipt.status}
                            </StatusPill>
                          </td>
                          <td role="cell">
                            <button
                              type="button"
                              className={styles.textButton}
                              aria-label={`Download receipt for ${receipt.date}`}
                              onClick={(e) =>
                                onReceipt(receipt.id, e.currentTarget)
                              }
                            >
                              Receipt ↓
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {hasMoreReceipts && (
                <Button
                  variant="secondary"
                  pending={loadingReceipts}
                  onClick={onMoreReceipts}
                >
                  Load more receipts
                </Button>
              )}
              <p className={styles.receiptNote}>
                Receipts go to the email you used at checkout. Store purchases
                are in your App Store or Google Play history.
              </p>
            </AccountSection>
            {!hasPremiumAccess && (
              <p className={styles.billingHelp}>
                Need help with a charge? See our{' '}
                <button
                  type="button"
                  onClick={(event) => onRefundPolicy(event.currentTarget)}
                >
                  Refund Policy
                </button>{' '}
                or contact <a href="mailto:support@hushvpn.com">Support</a>.
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}
