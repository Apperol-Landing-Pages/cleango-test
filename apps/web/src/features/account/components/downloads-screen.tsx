'use client';

import PhoneIcon from '@/icons/generated/PhoneIcon';
import AppleIcon from '@/icons/generated/AppleIcon';
import { AccountSection, PageHeading } from './account-primitives';
import { KeyCard } from './key-card';
import { StoreBadge } from './store-badge';
import styles from '../account.module.css';

export function DownloadsScreen({
  loadKey,
  onDownload,
}: {
  loadKey: (signal: AbortSignal) => Promise<string>;
  onDownload: (
    platform: 'apple' | 'google',
    trigger: HTMLButtonElement,
  ) => void;
}) {
  return (
    <div className={styles.screen}>
      <PageHeading
        title="Downloads"
        mobileDescription="HushVPN for iPhone and Android. One account works on up to 5 phones."
      >
        HushVPN is available for iPhone and Android. One account works on up to
        5 phones.
      </PageHeading>
      <div className={styles.downloadGrid}>
        {(
          [
            {
              platform: 'apple',
              title: 'iPhone',
              requirement: 'Requires iOS 15 or later',
              store: 'App Store',
            },
            {
              platform: 'google',
              title: 'Android',
              requirement: 'Requires Android 8.0 or later',
              store: 'Google Play',
            },
          ] as const
        ).map((item) => (
          <section key={item.platform} className={styles.downloadCard}>
            <div className={styles.downloadHeading}>
              <span className={styles.iconBox}>
                {item.platform === 'apple' ? <AppleIcon /> : <PhoneIcon />}
              </span>
              <div>
                <h2>{item.title}</h2>
                <p>{item.requirement}</p>
              </div>
            </div>
            <StoreBadge platform={item.platform} onDownload={onDownload} />
            <p className={styles.desktopCopy}>
              Free download · In-app subscription
            </p>
          </section>
        ))}
      </div>
      <AccountSection title="Set up in 3 steps">
        <ol className={styles.steps}>
          <li>
            <div>
              <h3>Install the app</h3>
              <p>Download HushVPN from the App Store or Google Play.</p>
            </div>
          </li>
          <li>
            <div>
              <h3>Sign in with your Hush Key</h3>
              <p>
                Tap “Already have a key? Log in” and enter the key from your
                Account page.
              </p>
            </div>
          </li>
          <li>
            <div>
              <h3>Connect</h3>
              <p>Tap the big button — you’re protected.</p>
            </div>
          </li>
        </ol>
      </AccountSection>
      <KeyCard compact loadKey={loadKey} />
    </div>
  );
}
