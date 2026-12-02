'use client';

import { Button } from '@/components/ui/button/button';
import PlusIcon from '@/icons/generated/PlusIcon';
import type { AccountView, DialogAction } from '../account.types';
import {
  AccountSection,
  DetailRows,
  PageHeading,
  ResponsiveText,
} from './account-primitives';
import { KeyCard } from './key-card';
import { DeviceList } from './device-list';
import { AccountNotice } from './account-primitives';
import styles from '../account.module.css';

export function AccountOverview({
  account,
  loadKey,
  onAction,
  keyRegenerated = false,
  highlightedDeviceId = null,
}: {
  account: AccountView;
  keyRegenerated?: boolean;
  highlightedDeviceId?: string | null;
  loadKey: (signal: AbortSignal) => Promise<string>;
  onAction: (action: DialogAction, trigger: HTMLButtonElement) => void;
}) {
  const remaining = Math.max(0, account.deviceLimit - account.devices.length);
  return (
    <div className={styles.screen}>
      <PageHeading
        title="Account"
        mobileDescription="Your status, Hush Key and devices."
      >
        Your account status, Hush Key and devices — all in one place.
      </PageHeading>
      <AccountSection title="Your account">
        <DetailRows
          rows={[
            {
              label: 'Status',
              value: account.status,
              ...(account.status === 'Premium'
                ? { tone: 'success' as const }
                : {}),
            },
            {
              label: 'Plan',
              value: (
                <>
                  {account.plan}
                  {account.renewal && (
                    <span className={styles.desktopRenewal}>
                      {' '}
                      · renews {account.renewal}
                    </span>
                  )}
                </>
              ),
            },
            ...(account.renewal
              ? [
                  {
                    label: 'Renews',
                    value: account.renewal,
                    className: styles.mobileRenewal!,
                  },
                ]
              : []),
            { label: 'Member since', value: account.memberSince },
          ]}
        />
      </AccountSection>
      <AccountSection
        title="Your Hush Key"
        description="Use this key to sign in to HushVPN on your other phones. Keep it private — anyone with it can use your Premium."
        mobileDescription="Use it to sign in on your other phones."
      >
        <KeyCard
          highlighted={keyRegenerated}
          created={account.keyCreated}
          loadKey={loadKey}
          action={
            <Button
              variant="secondary"
              onClick={(e) => onAction({ kind: 'regenerate' }, e.currentTarget)}
            >
              Regenerate key
            </Button>
          }
        />
        {keyRegenerated && (
          <AccountNotice title="Sign in again on your phones">
            Your old key no longer works and all phones were signed out. Open
            HushVPN on each phone and sign in with this new key.
          </AccountNotice>
        )}
      </AccountSection>
      <AccountSection
        title="Devices"
        id="account-devices"
        description={`One account covers up to ${account.deviceLimit} of your phones.`}
      >
        <div className={styles.deviceUsage}>
          <p>
            <span>
              {account.devices.length} of {account.deviceLimit} devices in use
            </span>
            <span>
              {remaining ? `${remaining} slots left` : 'No slots left'}
            </span>
          </p>
          <meter
            aria-label="Device slots in use"
            min={0}
            max={account.deviceLimit}
            value={account.devices.length}
          />
        </div>
        <DeviceList
          devices={account.devices}
          highlightedId={highlightedDeviceId}
          onRemove={(device, trigger) =>
            onAction({ kind: 'remove-device', device }, trigger)
          }
        />
        {account.devices.length === 0 && (
          <p className="sr-only">
            No phones connected yet. Add your first phone to get started.
          </p>
        )}
        <button
          type="button"
          className={styles.addPhone}
          onClick={(e) =>
            onAction(
              { kind: remaining ? 'add-phone' : 'limit' },
              e.currentTarget,
            )
          }
        >
          <PlusIcon />
          <span>
            <strong>Add a phone</strong>
            <span>
              <ResponsiveText mobile="Install HushVPN and sign in with your key">
                Install HushVPN on another phone and sign in with your Hush Key.
              </ResponsiveText>
            </span>
          </span>
        </button>
      </AccountSection>
      <AccountSection
        title="Delete account"
        mobileDescription="Deletes your key, logs out all devices and cancels a web subscription. Can’t be undone. Store subscriptions must be cancelled in the App Store or Google Play first."
        description="Deleting your account cancels your web subscription and logs out all your devices. This can’t be undone. Subscribed in the App Store or Google Play? Cancel there first — we’ll check before deleting."
      >
        <div className={styles.actions}>
          <Button
            variant="danger"
            onClick={(e) =>
              onAction(
                { kind: 'delete', source: account.deletion },
                e.currentTarget,
              )
            }
          >
            Delete account
          </Button>
        </div>
      </AccountSection>
    </div>
  );
}
