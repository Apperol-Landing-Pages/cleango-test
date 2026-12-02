'use client';

import { useRef, useState, type RefObject } from 'react';
import { Dialog } from '@/components/ui/dialog/dialog';
import { Button } from '@/components/ui/button/button';
import CheckIcon from '@/icons/generated/CheckIcon';
import CloseIcon from '@/icons/generated/CloseIcon';
import PhoneIcon from '@/icons/generated/PhoneIcon';
import WarningIcon from '@/icons/generated/WarningIcon';
import TrashIcon from '@/icons/generated/TrashIcon';
import InfoIcon from '@/icons/generated/InfoIcon';
import { Spinner } from '@/components/ui/spinner/spinner';
import type {
  AccountView,
  AsyncFeedback,
  DialogAction,
  DeviceView,
} from '../account.types';
import { KeyCard } from './key-card';
import { DeviceList } from './device-list';
import { StoreBadge } from './store-badge';
import styles from '../account.module.css';

export function AccountDialog({
  action,
  account,
  feedback,
  returnFocus,
  onClose,
  onConfirm,
  loadKey,
  onStore,
  onDownload,
  phoneState = 'waiting',
  onCheckPhone,
  onSelectDevice,
}: {
  action: DialogAction | null;
  account: AccountView;
  feedback: AsyncFeedback;
  returnFocus: RefObject<HTMLElement | null>;
  onClose: () => void;
  onConfirm: () => void;
  loadKey: (signal: AbortSignal) => Promise<string>;
  onStore: (store: 'apple' | 'google', trigger: HTMLButtonElement) => void;
  onDownload: (
    platform: 'apple' | 'google',
    trigger: HTMLButtonElement,
  ) => void;
  phoneState?: 'waiting' | 'connected' | 'expired';
  onCheckPhone: (platform: 'apple' | 'google') => void;
  onSelectDevice?: (device: DeviceView, trigger: HTMLButtonElement) => void;
}) {
  const safeButton = useRef<HTMLButtonElement>(null);
  const [platform, setPlatform] = useState<'apple' | 'google'>('apple');
  if (!action) return null;
  let title = '',
    description = '',
    label = '',
    safeLabel = 'Cancel';
  let danger = false;
  let details: string[] = [];
  const store =
    action.kind === 'delete' &&
    (action.source === 'apple' || action.source === 'google')
      ? action.source
      : null;
  switch (action.kind) {
    case 'logout':
      title = 'Sign out of HushVPN?';
      description = 'You’ll be signed out of your account on this website.';
      details = [
        'Save your Hush Key — you’ll need it to sign in again.',
        'Your subscription stays active — signing out doesn’t cancel it.',
      ];
      label = 'Sign out';
      safeLabel = 'Stay signed in';
      break;
    case 'regenerate':
      title = 'Generate a new Hush Key?';
      description =
        'Your current key stops working right away. Use this if someone else may know your key.';
      details = [
        'All your phones are signed out — sign in again with the new key.',
        'Your subscription stays the same.',
      ];
      label = 'Generate new key';
      safeLabel = 'Keep current key';
      break;
    case 'remove-device':
      title = `Remove ${action.device.name}?`;
      description =
        'This phone will be signed out of HushVPN and the slot will be freed up.';
      details = [
        'VPN on this phone turns off and it stops using your account.',
        'You can add it again anytime with your Hush Key.',
      ];
      label = 'Remove device';
      safeLabel = 'Keep device';
      danger = true;
      break;
    case 'remove-card':
      title = `Remove ${action.card.brand} •••• ${action.card.last4}?`;
      description = `This card will be deleted from your account. Your subscription will keep using your default card, ${action.defaultCard}.`;
      label = 'Remove card';
      safeLabel = 'Keep card';
      danger = true;
      break;
    case 'cancel':
      title = 'Cancel your subscription?';
      description = `You’ll keep Premium until ${action.accessUntil}. After that you’ll lose:`;
      details = [
        'Protection on up to 5 phones',
        '60+ server locations',
        'Private browsing with zero activity logs',
      ];
      label = 'Cancel subscription';
      safeLabel = 'Keep Premium';
      danger = true;
      break;
    case 'delete':
      if (store) {
        const name = store === 'apple' ? 'App Store' : 'Google Play';
        title = `Cancel your ${name} subscription first`;
        description = `Your Premium is billed by ${store === 'apple' ? 'Apple' : 'Google Play'}. Deleting your account won’t stop the charges — only you can cancel it in ${store === 'apple' ? 'the App Store' : 'Google Play'}.`;
        details = [
          `Open ${name} subscriptions and cancel HushVPN Premium.`,
          'Then come back here and delete your account.',
        ];
        safeLabel = 'Back to account';
      } else {
        title = 'Delete your account?';
        description =
          'This can’t be undone. We’ll erase your Hush Key and everything linked to it.';
        details = [
          action.source === 'ended'
            ? 'Your subscription has already ended — nothing more will be charged.'
            : 'Your web subscription is cancelled right away — no more charges.',
          `All ${account.devices.length} devices are logged out and your key stops working.`,
        ];
        label = 'Delete account';
        safeLabel = 'Keep my account';
        danger = true;
      }
      break;
    case 'add-phone':
      title = 'Add a phone';
      description = `Use HushVPN on up to ${account.deviceLimit} phones with one account. You have ${account.devices.length} of ${account.deviceLimit} in use.`;
      safeLabel = 'Close';
      break;
    case 'limit':
      title = 'Device limit reached';
      description = `Your account is already used on ${account.deviceLimit} phones. Remove one to add a new phone.`;
      safeLabel = 'Back to devices';
      break;
  }
  const connectionMessage =
    phoneState === 'connected'
      ? 'Phone connected.'
      : phoneState === 'expired'
        ? 'No new phone found. Check that you signed in, then check again.'
        : 'Waiting for your phone to sign in…';
  const detailed = ['add-phone', 'limit', 'cancel', 'remove-card'].includes(
    action.kind,
  );
  const safePrimary = action.kind === 'cancel';
  const destructiveSolid =
    danger && !['cancel', 'remove-card'].includes(action.kind);
  const safeAction = (
    <Button
      ref={safeButton}
      variant={safePrimary ? 'primary' : 'secondary'}
      className={safePrimary ? undefined : styles.dialogSecondary}
      disabled={feedback.pending}
      onClick={onClose}
    >
      {safeLabel}
    </Button>
  );
  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open && !feedback.pending) onClose();
      }}
      title={title}
      description={description}
      appearance={detailed ? 'account-detail' : 'account-confirm'}
      size={
        action.kind === 'add-phone'
          ? 'phone'
          : action.kind === 'remove-card'
            ? 'card'
            : 'default'
      }
      leadingIcon={
        detailed ? (
          action.kind === 'add-phone' ? (
            <PhoneIcon />
          ) : action.kind === 'remove-card' ? (
            <TrashIcon />
          ) : (
            <WarningIcon />
          )
        ) : undefined
      }
      hideMobileClose={['regenerate', 'remove-device', 'delete'].includes(
        action.kind,
      )}
      closeLabel={action.kind === 'add-phone' ? 'Close' : 'Close dialog'}
      busy={feedback.pending}
      initialFocusRef={safeButton}
      onCloseAutoFocus={(e) => {
        e.preventDefault();
        const target = returnFocus.current;
        if (target?.isConnected) target.focus();
        else document.getElementById('account-content')?.focus();
      }}
    >
      {details.length > 0 && (
        <ul
          className={styles.dialogDetails}
          data-tone={action.kind === 'cancel' ? 'loss' : undefined}
        >
          {details.map((detail) => (
            <li key={detail}>
              {action.kind === 'cancel' ? <CloseIcon /> : <CheckIcon />}
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      )}
      {action.kind === 'cancel' && (
        <p className={styles.dialogNote}>
          <InfoIcon />
          <span>
            No more charges after that. Your Hush Key stays — you can reactivate
            anytime.
          </span>
        </p>
      )}
      {action.kind === 'logout' && <KeyCard compact loadKey={loadKey} />}
      {action.kind === 'delete' && (store || action.source === 'ended') && (
        <div className={styles.mobileKey}>
          <KeyCard compact loadKey={loadKey} />
        </div>
      )}
      {action.kind === 'limit' && onSelectDevice && (
        <div className={styles.limitDevices}>
          <DeviceList
            devices={account.devices}
            onRemove={onSelectDevice}
            pending={feedback.pending}
          />
        </div>
      )}
      {action.kind === 'add-phone' && (
        <>
          <div
            className={styles.phoneTabs}
            role="group"
            aria-label="Phone platform"
          >
            {(['apple', 'google'] as const).map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={value === platform}
                onClick={() => setPlatform(value)}
              >
                {value === 'apple' ? 'iPhone' : 'Android'}
              </button>
            ))}
          </div>
          <ol className={styles.phoneSteps}>
            <li>
              <div>
                <strong>Install HushVPN</strong>
                <p>
                  Download the app from{' '}
                  {platform === 'apple' ? 'the App Store' : 'Google Play'}.
                </p>
                <StoreBadge platform={platform} onDownload={onDownload} />
              </div>
            </li>
            <li>
              <div>Open the app and tap “Already have a key? Log in”</div>
            </li>
            <li>
              <div>
                Enter your Hush Key
                <KeyCard compact label="" loadKey={loadKey} />
              </div>
            </li>
          </ol>
          <button
            type="button"
            className={styles.connectionStatus}
            aria-label={'Check connection. ' + connectionMessage}
            disabled={feedback.pending || phoneState === 'connected'}
            onClick={() => onCheckPhone(platform)}
          >
            <span aria-hidden="true">
              {phoneState === 'waiting' ? <Spinner /> : <CheckIcon />}
            </span>
            <span role="status">{connectionMessage}</span>
          </button>
        </>
      )}
      <div className={styles.dialogError} role="alert">
        {feedback.error}
      </div>
      {action.kind !== 'add-phone' && (
        <div className={styles.dialogActions}>
          {safePrimary && safeAction}
          {label && (
            <Button
              variant={
                destructiveSolid
                  ? 'danger-solid'
                  : danger
                    ? 'danger'
                    : 'primary'
              }
              pending={feedback.pending}
              onClick={onConfirm}
            >
              {label}
            </Button>
          )}
          {store && (
            <Button onClick={(e) => onStore(store, e.currentTarget)}>
              Manage in {store === 'apple' ? 'App Store' : 'Google Play'} ↗
            </Button>
          )}
          {!safePrimary && safeAction}
        </div>
      )}
    </Dialog>
  );
}
