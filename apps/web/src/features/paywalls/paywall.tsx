'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import styles from './paywall.module.css';

export type PaywallContent = {
  title: string;
  variantId?: string;
  media:
    | { type: 'image'; src: string }
    | { type: 'video'; src: string; poster?: string };
  benefits: readonly string[];
  mobileBenefits?: readonly string[];
  offer: string;
  renewal: string;
  paymentMethod: 'apple' | 'google' | 'continue';
  successPath: string;
};

function BackgroundVideo({
  src,
  poster,
}: {
  src: string;
  poster?: string | undefined;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const startPlayback = () => {
      if (document.visibilityState === 'hidden' || !video.paused) return;
      video.muted = true;
      void video.play().catch(() => {
        // A later user gesture retries playback if this browser blocks autoplay.
      });
    };

    startPlayback();
    video.addEventListener('loadeddata', startPlayback);
    window.addEventListener('pageshow', startPlayback);
    document.addEventListener('visibilitychange', startPlayback);
    window.addEventListener('pointerdown', startPlayback);
    window.addEventListener('touchstart', startPlayback);

    return () => {
      video.removeEventListener('loadeddata', startPlayback);
      window.removeEventListener('pageshow', startPlayback);
      document.removeEventListener('visibilitychange', startPlayback);
      window.removeEventListener('pointerdown', startPlayback);
      window.removeEventListener('touchstart', startPlayback);
    };
  }, [src]);

  return (
    <video
      ref={videoRef}
      className={styles.heroVideo}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      disablePictureInPicture
      aria-hidden="true"
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}

function Benefits({
  items,
  className,
}: {
  items: readonly string[];
  className?: string | undefined;
}) {
  return (
    <ul className={`${styles.benefits} ${className ?? ''}`}>
      {items.map((benefit) => (
        <li key={benefit}>
          <Image
            src="/paywalls/shared/check.svg"
            alt=""
            width={22}
            height={22}
          />
          <span>{benefit}</span>
        </li>
      ))}
    </ul>
  );
}

export function Paywall({ content }: { content: PaywallContent }) {
  const router = useRouter();
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [paymentError, setPaymentError] = useState(false);

  return (
    <main
      id="main-content"
      className={styles.paywall}
      data-paywall
      data-variant={content.variantId}
      data-payment-error={paymentError || undefined}
      data-media={content.media.type}
      data-payment-method={content.paymentMethod}
    >
      <div className={styles.backdrop} aria-hidden="true">
        {content.media.type === 'video' ? (
          <BackgroundVideo
            src={content.media.src}
            poster={content.media.poster}
          />
        ) : (
          <div
            className={styles.heroPhoto}
            style={{ backgroundImage: `url("${content.media.src}")` }}
          />
        )}
      </div>
      <Link className={styles.close} href="/" aria-label="Close paywall">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </Link>

      <div className={styles.content}>
        <h1>{content.title}</h1>
        <Benefits
          items={content.benefits}
          className={
            content.mobileBenefits ? styles.desktopBenefits : undefined
          }
        />
        {content.mobileBenefits && (
          <Benefits
            items={content.mobileBenefits}
            className={styles.mobileBenefits}
          />
        )}

        <div className={styles.offer}>
          <h2>{content.offer}</h2>
          <p>{content.renewal}</p>
        </div>

        {paymentError && (
          <div className={styles.paymentError} role="alert">
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <circle cx="10" cy="10" r="7.25" />
              <path d="M10 6.2v4.3M10 13.8h.01" />
            </svg>
            <div>
              <strong>Payment didn’t go through</strong>
              <p>
                You were not charged. Try again or choose another card in your
                wallet.
              </p>
            </div>
          </div>
        )}

        <button
          className={styles.paymentButton}
          type="button"
          onClick={() => setPaymentOpen(true)}
          aria-label={
            content.paymentMethod === 'continue'
              ? 'Continue'
              : `Pay with ${content.paymentMethod === 'google' ? 'Google Pay' : 'Apple Pay'}`
          }
        >
          {content.paymentMethod === 'continue' ? (
            <span>Continue</span>
          ) : (
            <>
              <Image
                src={
                  content.paymentMethod === 'google'
                    ? '/paywalls/shared/google-logo.svg'
                    : '/paywalls/shared/apple-logo.svg'
                }
                alt=""
                width={24}
                height={24}
              />
              <span>Pay</span>
            </>
          )}
        </button>

        <p className={styles.legal}>
          By continuing, you are signing up for a subscription that
          automatically renews at the end of the selected period unless canceled
          at least 24 hours before the current period ends. To avoid being
          charged, please contact our support to cancel at least 24 hours in
          advance. If you’re unsure how to cancel, refer to our{' '}
          <Link href="/terms">Terms of Use</Link>. You may wish to take a
          screenshot of this information for your reference. By proceeding, you
          also agree to our <Link href="/privacy">App Privacy Policy</Link>,{' '}
          <Link href="/privacy">Website Privacy Policy</Link>, and{' '}
          <Link href="/terms">Terms of Use</Link>.
        </p>
      </div>

      <Dialog.Root open={paymentOpen} onOpenChange={setPaymentOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className={styles.dialogOverlay} />
          <Dialog.Content className={styles.dialogContent}>
            <Dialog.Close
              className={styles.dialogClose}
              aria-label="Close payment preview"
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </Dialog.Close>
            <Dialog.Title className={styles.dialogTitle}>
              Confirm payment
            </Dialog.Title>
            <Dialog.Description className={styles.dialogDescription}>
              {`${content.offer}. ${content.renewal} This is a preview; no charge will be made.`}
            </Dialog.Description>
            <div className={styles.dialogActions}>
              <button
                type="button"
                className={styles.dialogCancel}
                onClick={() => {
                  setPaymentOpen(false);
                  setPaymentError(true);
                }}
              >
                Cancel
              </button>
              <button
                type="button"
                className={styles.dialogOk}
                onClick={() => {
                  setPaymentOpen(false);
                  router.push(content.successPath);
                }}
              >
                OK
              </button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </main>
  );
}
