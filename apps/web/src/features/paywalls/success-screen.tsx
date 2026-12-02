'use client';

import Image from 'next/image';
import { useState } from 'react';
import styles from './success-screen.module.css';

const previewKey = '2866 0355 5349 9265';
const previewEmail = 'anna@example.com';

export function SuccessScreen() {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>(
    'idle',
  );

  async function copyKey() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(previewKey);
      } else {
        const field = document.createElement('textarea');
        field.value = previewKey;
        field.style.position = 'fixed';
        field.style.opacity = '0';
        document.body.appendChild(field);
        field.select();
        const copied = document.execCommand('copy');
        field.remove();
        if (!copied) throw new Error('Copy failed');
      }
      setCopyStatus('copied');
    } catch {
      setCopyStatus('error');
    }
  }

  return (
    <main id="main-content" className={styles.screen} data-paywall>
      <span className={styles.brand}>HushVPN</span>
      <div className={styles.content}>
        <Image
          className={styles.successIcon}
          src="/paywalls/main/success/success.svg"
          alt=""
          width={72}
          height={72}
          priority
        />
        <h1>You’re in! One step left</h1>
        <p className={styles.intro}>Your 3-day free trial has started.</p>

        <section className={styles.keyCard} aria-labelledby="hush-key-title">
          <div className={styles.keyIntro}>
            <Image
              src="/paywalls/main/success/shield.svg"
              alt=""
              width={24}
              height={24}
            />
            <div>
              <h2 id="hush-key-title">This is your Hush Key</h2>
              <p>
                You’ll use it to sign in on your other phones. Copy it and keep
                it somewhere safe — we can’t show it to you again without it.
              </p>
            </div>
          </div>

          <div
            className={styles.keyDigits}
            aria-label={`Hush Key ${previewKey}`}
          >
            {previewKey.split(' ').map((part, index) => (
              <span key={index} aria-hidden="true">
                {part}
              </span>
            ))}
          </div>

          <button className={styles.copyButton} type="button" onClick={copyKey}>
            {copyStatus === 'copied'
              ? 'Copied'
              : copyStatus === 'error'
                ? 'Try again'
                : 'Copy key'}
          </button>
          <span className="sr-only" role="status">
            {copyStatus === 'copied'
              ? 'Hush Key copied to clipboard'
              : copyStatus === 'error'
                ? 'Could not copy Hush Key'
                : ''}
          </span>
        </section>

        <div className={styles.confirmation} role="status">
          <Image
            src="/paywalls/main/success/mail.svg"
            alt=""
            width={20}
            height={20}
          />
          <p>
            Payment confirmed. We’ve sent the details and your Hush Key to{' '}
            <span>{previewEmail}</span>.
          </p>
        </div>

        <p className={styles.downloadIntro}>
          Download the app to start using Premium — you’ll be signed in
          automatically.
        </p>
        <button className={styles.downloadButton} type="button" disabled>
          Download the app
        </button>
        <p className={styles.platforms}>Available for iPhone and Android</p>
      </div>

      <p className={styles.support}>
        Need help? Email{' '}
        <a href="mailto:support@hushvpn.com">support@hushvpn.com</a>.
      </p>
    </main>
  );
}
