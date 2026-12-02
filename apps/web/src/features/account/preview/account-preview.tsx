'use client';

import { useEffect, useRef, useState } from 'react';
import { Button, IconButton } from '@/components/ui/button/button';
import CloseIcon from '@/icons/generated/CloseIcon';
import { Dialog } from '@/components/ui/dialog/dialog';
import { Theme } from '@/components/ui/theme/theme';
import { SignIn } from '@/features/auth/sign-in';
import type {
  AccountPage,
  DialogAction,
  PaymentMethodView,
} from '../account.types';
import { AccountShell } from '../components/account-shell';
import { AccountOverview } from '../components/account-overview';
import { AccountDialog } from '../components/account-dialog';
import { AccountFeedback } from '../components/account-primitives';
import { SubscriptionScreen } from '../components/subscription-screen';
import { BillingScreen } from '../components/billing-screen';
import { DownloadsScreen } from '../components/downloads-screen';
import {
  accountFixture,
  cardsFixture,
  newCardFixture,
  previewKey,
  previewNewKey,
  receiptsFixture,
  subscriptionFixture,
  type SubscriptionScenario,
} from './account.fixtures';
import styles from './preview.module.css';

export type AccountPreviewProps = {
  screen?: AccountPage | 'sign-in';
  subscription?: SubscriptionScenario;
  dialog?: DialogAction['kind'];
  billingTab?: 'methods' | 'history';
  deviceState?: 'normal' | 'empty' | 'limit' | 'connected';
  cardState?: 'normal' | 'added' | 'removed' | 'empty' | 'form' | 'filled';
  signInState?: 'empty' | 'entered' | 'pending' | 'invalid' | 'expired';
  failOperations?: boolean;
  emptyReceipts?: boolean;
};

function SyntheticCardFields({
  filled,
  pending,
  onSubmit,
}: {
  filled: boolean;
  pending: boolean;
  onSubmit: () => void;
}) {
  // Deliberately inert: card entry belongs to a PSP's hosted fields. Never collect PAN/CVC here.
  return (
    <div className={styles.cardMock}>
      <p className={styles.previewLabel}>
        Payment provider area · visual fixture only
      </p>
      <div>
        <span>Card number</span>
        <div className={styles.mockField}>
          {filled ? '•••• •••• •••• 4242' : '1234 1234 1234 1234'}
        </div>
      </div>
      <div className={styles.mockColumns}>
        <div>
          <span>Expiry date</span>
          <div className={styles.mockField}>
            {filled ? '11 / 29' : 'MM / YY'}
          </div>
        </div>
        <div>
          <span>Security code</span>
          <div className={styles.mockField}>{filled ? '•••' : 'CVC'}</div>
        </div>
      </div>
      <div>
        <span>Country</span>
        <div className={styles.mockField}>Poland</div>
      </div>
      <label>
        <input type="checkbox" checked readOnly disabled /> Make this my default
        payment method
      </label>
      <Button pending={pending} onClick={onSubmit}>
        Preview card added
      </Button>
      <p>
        These fields cannot accept payment details. The real form will be
        provided by the selected payment provider.
      </p>
    </div>
  );
}

export function AccountPreview({
  screen = 'account',
  subscription = 'active',
  dialog,
  billingTab = 'methods',
  deviceState = 'normal',
  cardState = 'normal',
  signInState = 'empty',
  failOperations = false,
  emptyReceipts = false,
}: AccountPreviewProps) {
  const [page, setPage] = useState<AccountPage | 'sign-in'>(screen);
  const [plan, setPlan] = useState(subscription);
  const [account, setAccount] = useState(() => ({
    ...accountFixture,
    status: subscription === 'none' ? 'Free' : 'Premium',
    plan: subscription === 'none' ? 'Free' : 'Weekly',
    renewal:
      subscription === 'none' || subscription === 'cancelled'
        ? null
        : accountFixture.renewal,
    deletion:
      subscription === 'apple' || subscription === 'google'
        ? subscription
        : subscription === 'none'
          ? ('ended' as const)
          : ('web' as const),
    devices:
      deviceState === 'empty'
        ? []
        : deviceState === 'limit'
          ? [
              ...accountFixture.devices,
              ...[3, 4, 5].map((n) => ({
                id: `demo-phone-${n}`,
                name: `Phone ${n}`,
                detail: 'Android · Last active yesterday',
              })),
            ]
          : deviceState === 'connected'
            ? [
                ...accountFixture.devices,
                {
                  id: 'demo-new-phone',
                  name: 'iPhone 16',
                  detail: 'iOS 18 · Active now',
                },
              ]
            : accountFixture.devices,
  }));
  const [key, setKey] = useState(previewKey);
  const [keyRegenerated, setKeyRegenerated] = useState(false);
  const [highlightedDeviceId, setHighlightedDeviceId] = useState<string | null>(
    deviceState === 'connected' ? 'demo-new-phone' : null,
  );
  const [highlightedCardId, setHighlightedCardId] = useState<string | null>(
    cardState === 'added' || cardState === 'removed' ? newCardFixture.id : null,
  );
  const [limitRemoval, setLimitRemoval] = useState<Extract<
    DialogAction,
    { kind: 'remove-device' }
  > | null>(null);
  const limitReturnFocus = useRef<HTMLElement | null>(null);
  const [cards, setCards] = useState<PaymentMethodView[]>(() =>
    cardState === 'empty'
      ? []
      : cardState === 'removed'
        ? [newCardFixture]
        : cardState === 'added'
          ? [
              newCardFixture,
              { ...cardsFixture[0]!, isDefault: false, canRemove: true },
            ]
          : cardsFixture,
  );
  const [tab, setTab] = useState(billingTab);
  const [showCardForm, setShowCardForm] = useState(
    cardState === 'form' || cardState === 'filled',
  );
  const [pending, setPending] = useState(false);
  const [pendingCard, setPendingCard] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(
    deviceState === 'connected'
      ? 'Phone connected'
      : cardState === 'added'
        ? 'Card added and set as default'
        : cardState === 'removed'
          ? 'Visa •••• 7398 removed'
          : null,
  );
  const [info, setInfo] = useState<{
    title: string;
    text: string;
    trigger: HTMLElement | null;
  } | null>(null);
  const [phoneState, setPhoneState] = useState<
    'waiting' | 'connected' | 'expired'
  >('waiting');
  const [selected, setSelected] = useState<DialogAction | null>(() => {
    if (!dialog) return null;
    if (dialog === 'remove-device')
      return {
        kind: dialog,
        device: account.devices[1] ?? account.devices[0]!,
      };
    if (dialog === 'remove-card')
      return {
        kind: dialog,
        card: cardsFixture[0]!,
        defaultCard: 'Mastercard •••• 4242',
      };
    if (dialog === 'delete') return { kind: dialog, source: account.deletion };
    if (dialog === 'cancel') return { kind: dialog, accessUntil: '20.11.2026' };
    return { kind: dialog };
  });
  const returnFocus = useRef<HTMLElement | null>(null);
  const nextPhoneId = useRef(1);
  const inFlight = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  function run(success: () => void) {
    if (inFlight.current) return;
    inFlight.current = true;
    setPending(true);
    setError(null);
    timer.current = setTimeout(() => {
      inFlight.current = false;
      setPending(false);
      setPendingCard(null);
      if (failOperations) {
        setError(
          'The operation wasn’t completed. Your details are unchanged. Try again.',
        );
        return;
      }
      success();
    }, 700);
  }
  function open(action: DialogAction, trigger: HTMLElement) {
    if (action.kind === 'add-phone') setPhoneState('waiting');
    returnFocus.current = trigger;
    setSelected(action);
    setError(null);
  }
  function explain(title: string, text: string, trigger?: HTMLElement) {
    setInfo({
      title,
      text,
      trigger:
        trigger ??
        (document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null),
    });
  }
  function externalStore(
    store: 'apple' | 'google',
    trigger: HTMLButtonElement,
  ) {
    explain(
      store === 'apple' ? 'App Store' : 'Google Play',
      'This preview does not open or change a store subscription. The real destination will be supplied during integration.',
      trigger,
    );
  }
  function download(platform: 'apple' | 'google', trigger: HTMLButtonElement) {
    explain(
      platform === 'apple' ? 'Download for iPhone' : 'Download for Android',
      'The published HushVPN store link has not been supplied yet. This preview does not install an app.',
      trigger,
    );
  }
  async function loadKey(signal: AbortSignal) {
    if (signal.aborted || failOperations)
      throw new Error('Preview reveal unavailable');
    return key;
  }
  function confirm() {
    if (!selected) return;
    run(() => {
      switch (selected.kind) {
        case 'logout':
          setKey('');
          setPage('sign-in');
          setNotice(null);
          break;
        case 'delete':
          if (selected.source === 'apple' || selected.source === 'google')
            return;
          setKey('');
          setPage('sign-in');
          setNotice('Account deleted — preview only');
          break;
        case 'regenerate':
          setKey(previewNewKey);
          setKeyRegenerated(true);
          setHighlightedDeviceId(null);
          setAccount((current) => ({
            ...current,
            keyCreated: '20.11.2026',
            devices: [],
          }));
          setNotice('New Hush Key generated — preview only');
          break;
        case 'remove-device':
          setAccount((current) => ({
            ...current,
            devices: current.devices.filter((d) => d.id !== selected.device.id),
          }));
          setNotice(`${selected.device.name} removed`);
          break;
        case 'remove-card':
          setCards((current) =>
            current.filter((card) => card.id !== selected.card.id),
          );
          setNotice(
            `${selected.card.brand} •••• ${selected.card.last4} removed`,
          );
          break;
        case 'cancel':
          setPlan('cancelled');
          setAccount((current) => ({ ...current, renewal: null }));
          setNotice('Subscription cancelled — preview only');
          break;
      }
      setSelected(null);
    });
  }
  const defaultCard = cards.find((card) => card.isDefault);
  const currentSubscription = subscriptionFixture(plan, defaultCard ?? null);
  const nextCharge =
    plan === 'none' || plan === 'cancelled'
      ? null
      : {
          amount: '$9.99',
          date: '20.11.2026',
          method: defaultCard
            ? `${defaultCard.brand} •••• ${defaultCard.last4}`
            : 'No payment method',
        };
  return (
    <Theme theme="dark">
      <div className={styles.pageFeedback}>
        <div>
          <AccountFeedback message={notice} />
          <AccountFeedback message={selected ? null : error} error />
        </div>
        {(notice || (!selected && error)) && (
          <IconButton
            variant="ghost"
            label="Dismiss notification"
            onClick={() => {
              setNotice(null);
              setError(null);
              document
                .getElementById('account-content')
                ?.focus({ preventScroll: true });
            }}
          >
            <CloseIcon />
          </IconButton>
        )}
      </div>
      <AccountShell
        {...(page === 'sign-in' ? {} : { page })}
        showBilling={plan !== 'apple' && plan !== 'google'}
        onNavigate={(next) => {
          if (pending) return;
          setPage(next);
          setNotice(null);
          setError(null);
        }}
        onLogout={(trigger) => open({ kind: 'logout' }, trigger)}
        onHelp={(trigger) =>
          explain(
            'Help Center',
            'The Help Center is a separate development task. Contact support@hushvpn.com for assistance.',
            trigger,
          )
        }
        onDocument={(title, trigger) =>
          explain(
            title,
            'The approved legal text will be connected when this page is implemented.',
            trigger,
          )
        }
      >
        {page === 'sign-in' && (
          <SignIn
            key={page}
            initialValue={
              signInState === 'empty' || signInState === 'expired'
                ? ''
                : previewKey
            }
            pending={pending || signInState === 'pending'}
            error={
              error ||
              (signInState === 'invalid'
                ? 'We couldn’t sign you in. Check your Hush Key and try again.'
                : signInState === 'expired'
                  ? 'Your session has ended. Sign in again to continue.'
                  : null)
            }
            onSignIn={() =>
              run(() => {
                setKey(previewKey);
                setPage('account');
              })
            }
            onRecovery={(trigger) =>
              explain(
                'Recover Hush Key',
                'Recovery is a separate flow. No recovery request is sent from this preview.',
                trigger,
              )
            }
            onDownload={() => setPage('downloads')}
          />
        )}
        {page === 'account' && (
          <AccountOverview
            key={key}
            account={account}
            keyRegenerated={keyRegenerated}
            highlightedDeviceId={highlightedDeviceId}
            loadKey={loadKey}
            onAction={open}
          />
        )}
        {page === 'downloads' && (
          <DownloadsScreen loadKey={loadKey} onDownload={download} />
        )}
        {page === 'subscription' && (
          <SubscriptionScreen
            subscription={currentSubscription}
            pending={pending}
            onAction={open}
            onPrimary={(action, trigger) => {
              if (action === 'update-card') {
                setPage('billing');
                setTab('methods');
                setShowCardForm(true);
              } else if (action === 'reactivate')
                run(() => {
                  setPlan('active');
                  setAccount((current) => ({
                    ...current,
                    renewal: accountFixture.renewal,
                  }));
                  setNotice('Subscription renewed — preview only');
                });
              else if (action === 'manage-store')
                externalStore(plan === 'apple' ? 'apple' : 'google', trigger);
              else
                explain(
                  action === 'get-premium' ? 'Get Premium' : 'Change plan',
                  'Pricing and checkout will be connected to the backend catalog. This preview does not start a purchase.',
                  trigger,
                );
            }}
          />
        )}
        {page === 'billing' && (
          <BillingScreen
            tab={tab}
            onTab={setTab}
            cards={cards}
            highlightedCardId={highlightedCardId}
            onRefundPolicy={(trigger) =>
              explain(
                'Refund Policy',
                'The approved refund policy will be connected with the legal pages. Contact support@hushvpn.com for billing questions.',
                trigger,
              )
            }
            receipts={
              emptyReceipts
                ? []
                : plan === 'none'
                  ? receiptsFixture.slice(2)
                  : receiptsFixture
            }
            nextCharge={nextCharge}
            hasPremiumAccess={currentSubscription.hasPremiumAccess}
            onAction={open}
            pendingCardId={pendingCard}
            onSetDefault={(id) => {
              if (inFlight.current) return;
              setPendingCard(id);
              run(() => {
                setCards((current) =>
                  current.map((card) => ({
                    ...card,
                    isDefault: card.id === id,
                    canRemove: card.id !== id,
                  })),
                );
                setHighlightedCardId(id);
                setNotice('Default payment method updated');
              });
            }}
            onAddCard={() => setShowCardForm(true)}
            onCancelAdd={() => {
              if (!pending) setShowCardForm(false);
            }}
            paymentForm={
              showCardForm ? (
                <SyntheticCardFields
                  filled={cardState === 'filled'}
                  pending={pending}
                  onSubmit={() =>
                    run(() => {
                      setCards((current) => [
                        newCardFixture,
                        ...current
                          .filter((card) => card.id !== newCardFixture.id)
                          .map((card) => ({
                            ...card,
                            isDefault: false,
                            canRemove: true,
                          })),
                      ]);
                      setShowCardForm(false);
                      setHighlightedCardId(newCardFixture.id);
                      setNotice('Card added and set as default');
                    })
                  }
                />
              ) : undefined
            }
            onReceipt={(_id, trigger) =>
              explain(
                'Receipt',
                'Receipts must be fetched with an authenticated request. No document is downloaded from this preview.',
                trigger,
              )
            }
            onSubscribe={() => setPage('subscription')}
          />
        )}
      </AccountShell>
      <AccountDialog
        action={selected}
        account={account}
        feedback={{ pending, error }}
        returnFocus={returnFocus}
        onClose={() => {
          if (!pending) {
            setSelected(null);
            setError(null);
          }
        }}
        onSelectDevice={(device, trigger) => {
          limitReturnFocus.current = trigger;
          setLimitRemoval({ kind: 'remove-device', device });
          setError(null);
        }}
        onConfirm={confirm}
        loadKey={loadKey}
        onStore={externalStore}
        onDownload={download}
        phoneState={phoneState}
        onCheckPhone={(platform) => {
          if (account.devices.length >= account.deviceLimit) {
            setSelected({ kind: 'limit' });
            return;
          }
          run(() => {
            const number = nextPhoneId.current++;
            setHighlightedDeviceId('demo-added-phone-' + number);
            setAccount((current) => ({
              ...current,
              devices: [
                ...current.devices,
                {
                  id: `demo-added-phone-${number}`,
                  name: `${platform === 'apple' ? 'iPhone 16' : 'Pixel 9'}${number > 1 ? ` (${number})` : ''}`,
                  detail: `${platform === 'apple' ? 'iOS 18' : 'Android 15'} · Active now`,
                },
              ],
            }));
            setPhoneState('connected');
            setNotice('Phone connected — preview only');
          });
        }}
      />
      {limitRemoval && (
        <AccountDialog
          action={limitRemoval}
          account={account}
          feedback={{ pending, error }}
          returnFocus={limitReturnFocus}
          onClose={() => {
            if (!pending) {
              setLimitRemoval(null);
              setError(null);
            }
          }}
          onConfirm={() =>
            run(() => {
              setAccount((current) => ({
                ...current,
                devices: current.devices.filter(
                  (device) => device.id !== limitRemoval.device.id,
                ),
              }));
              setNotice(limitRemoval.device.name + ' removed');
              setLimitRemoval(null);
              setSelected(null);
            })
          }
          loadKey={loadKey}
          onStore={externalStore}
          onDownload={download}
          onCheckPhone={() => {}}
        />
      )}
      {info && (
        <Dialog
          open
          title={info.title}
          description={info.text}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            const target = info.trigger?.isConnected
              ? info.trigger
              : document.getElementById('account-content');
            target?.focus({ preventScroll: true });
          }}
          onOpenChange={(open) => {
            if (!open) setInfo(null);
          }}
        >
          <Button onClick={() => setInfo(null)}>Close</Button>
        </Dialog>
      )}
    </Theme>
  );
}
