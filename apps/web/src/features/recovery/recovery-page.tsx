'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { AppLink } from '@/components/ui/link/app-link';
import styles from './recovery.module.css';

const methods = [
  {
    title: 'Check your password manager',
    content: (
      <>
        <p>
          If you saved your Hush Key when you created the account, search for
          “HushVPN” in your password manager.
        </p>
        <div className={styles.mockSteps}>
          <span>
            <b>1</b>
            <strong>Open passwords</strong>
            <small>Use your usual password manager.</small>
          </span>
          <span>
            <b>2</b>
            <strong>Search HushVPN</strong>
            <small>Look for a 16-digit key.</small>
          </span>
          <span>
            <b>3</b>
            <strong>Sign in</strong>
            <small>Enter all four groups of digits.</small>
          </span>
        </div>
      </>
    ),
  },
  {
    title: 'Use another signed-in device',
    content: (
      <>
        <p>
          If HushVPN is still signed in on another phone, you can view and copy
          the key there.
        </p>
        <ol>
          <li>Open HushVPN on the signed-in phone.</li>
          <li>Go to Settings → My account → Hush Key.</li>
          <li>Copy the key securely or write it down.</li>
          <li>Enter it on the new device.</li>
        </ol>
        <div className={styles.keySamples}>
          <code>0000 0000 0000 0000</code>
          <code>0000-0000-0000-0000</code>
        </div>
      </>
    ),
  },
  {
    title: 'Contact support with an active web subscription',
    content: (
      <>
        <div className={styles.privacyNote}>
          <strong>Keep your Hush Key private</strong>
          <p>
            Never send us the full key. We do not need it to check a web
            payment.
          </p>
        </div>
        <p>
          Write to <a href="mailto:support@hushvpn.com">support@hushvpn.com</a>{' '}
          from the email used for the web payment and include:
        </p>
        <ul>
          <li>Payment date and amount</li>
          <li>Transaction or receipt reference</li>
          <li>The last four digits of the payment card, if applicable</li>
        </ul>
      </>
    ),
  },
  {
    title: 'Restore an App Store or Google Play purchase',
    content: (
      <>
        <div className={styles.restoreNote}>
          <strong>Purchased in the mobile app?</strong>
          <p>
            Your store account can restore access without your old Hush Key.
          </p>
        </div>
        <ol>
          <li>Install HushVPN using the same Apple ID or Google account.</li>
          <li>Open the app and choose Restore purchase.</li>
          <li>After access is restored, save the new Hush Key securely.</li>
        </ol>
      </>
    ),
  },
] as const;

export function RecoveryPage() {
  const methodsRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const expanded = window.matchMedia('(min-width: 49rem)').matches;
    methodsRef.current?.querySelectorAll('details').forEach((item) => {
      item.open = expanded;
    });
  }, []);
  return (
    <div className={styles.page} data-theme="light">
      <header className={styles.header}>
        <AppLink href="/" aria-label="HushVPN home">
          <Image
            src="/brand/hush-logo.svg"
            alt="HushVPN"
            width={262}
            height={41}
            priority
          />
        </AppLink>
        <AppLink href="/help">Support</AppLink>
      </header>
      <main className={styles.main} id="main-content">
        <AppLink className={styles.back} href="/sign-in">
          <span aria-hidden="true">‹</span> Back to sign in
        </AppLink>
        <div className={styles.heading}>
          <h1>Recover your Hush Key</h1>
          <p>
            Try these methods in order. For your privacy, HushVPN cannot look up
            or send you the full key.
          </p>
        </div>
        <div className={styles.methods} ref={methodsRef}>
          {methods.map((method, index) => (
            <details key={method.title} className={styles.method}>
              <summary>
                <span>
                  <small>METHOD {index + 1}</small>
                  <strong>{method.title}</strong>
                </span>
                <span className={styles.chevron} aria-hidden="true">
                  ⌄
                </span>
              </summary>
              <div className={styles.methodBody}>{method.content}</div>
            </details>
          ))}
        </div>
      </main>
      <footer className={styles.footer}>
        <a href="mailto:support@hushvpn.com">support@hushvpn.com</a>
        <nav aria-label="Legal">
          <AppLink href="/privacy">Privacy</AppLink>
          <AppLink href="/terms">Terms</AppLink>
        </nav>
      </footer>
    </div>
  );
}
