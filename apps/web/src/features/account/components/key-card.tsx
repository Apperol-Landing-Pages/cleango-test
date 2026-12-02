'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Button, IconButton } from '@/components/ui/button/button';
import CopyIcon from '@/icons/generated/CopyIcon';
import CloseIcon from '@/icons/generated/CloseIcon';
import { cx } from '@/lib/class-names';
import { AccountFeedback } from './account-primitives';
import styles from '../account.module.css';

export function KeyCard({
  created,
  loadKey,
  action,
  compact = false,
  highlighted = false,
  label = 'Your Hush Key',
}: {
  created?: string;
  loadKey: (signal: AbortSignal) => Promise<string>;
  action?: ReactNode;
  compact?: boolean;
  highlighted?: boolean;
  label?: string;
}) {
  const [key, setKey] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const request = useRef<AbortController | null>(null);
  useEffect(() => () => request.current?.abort(), []);
  useEffect(() => {
    if (!key) return;
    const conceal = () => {
      if (document.hidden) setKey(null);
    };
    const timer = window.setTimeout(() => setKey(null), 60_000);
    document.addEventListener('visibilitychange', conceal);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', conceal);
    };
  }, [key]);
  async function reveal() {
    if (request.current) return;
    const controller = new AbortController();
    request.current = controller;
    setPending(true);
    setMessage(null);
    const timeout = window.setTimeout(() => controller.abort(), 15_000);
    try {
      const value = await Promise.race([
        loadKey(controller.signal),
        new Promise<never>((_, reject) =>
          controller.signal.addEventListener(
            'abort',
            () => reject(new Error('aborted')),
            { once: true },
          ),
        ),
      ]);
      if (!/^\d{16}$/.test(value))
        throw new Error('Invalid credential response');
      if (!controller.signal.aborted) setKey(value);
    } catch {
      setError(true);
      setMessage('Couldn’t show your key. Try again.');
    } finally {
      window.clearTimeout(timeout);
      request.current = null;
      setPending(false);
    }
  }
  async function copy() {
    if (!key) return;
    try {
      await navigator.clipboard.writeText(key.match(/.{4}/g)!.join(' '));
      setError(false);
      setMessage('Key copied. Keep it private.');
    } catch {
      setError(true);
      setMessage('Copy isn’t available. Select your key and copy it manually.');
    }
  }
  return (
    <div
      className={cx(styles.keyCard, compact && styles.compactKey)}
      data-highlighted={highlighted || undefined}
    >
      {(!compact || label) && (
        <div className={styles.keyMeta}>
          <span>{compact ? label : 'Hush Key'}</span>
          {created && <span>Created {created}</span>}
        </div>
      )}
      <div
        className={styles.keyDigits}
        role="group"
        aria-label={key ? 'Your Hush Key' : 'Your Hush Key is hidden'}
      >
        {[0, 1, 2, 3].map((i) => (
          <span key={i}>{key ? key.slice(i * 4, i * 4 + 4) : '••••'}</span>
        ))}
      </div>
      <div className={styles.actions}>
        {key ? (
          <Button variant={compact ? 'ghost' : 'primary'} onClick={copy}>
            {compact && <CopyIcon />}
            {compact ? 'Copy' : 'Copy key'}
          </Button>
        ) : (
          <Button
            variant={compact ? 'ghost' : 'primary'}
            pending={pending}
            onClick={reveal}
          >
            Show key
          </Button>
        )}
        {key && !compact && (
          <Button
            variant="ghost"
            onClick={() => {
              setKey(null);
              setMessage(null);
            }}
          >
            Hide key
          </Button>
        )}
        {key && compact && (
          <IconButton
            label="Hide key"
            className={styles.compactHide}
            variant="ghost"
            onClick={() => {
              setKey(null);
              setMessage(null);
            }}
          >
            <CloseIcon />
          </IconButton>
        )}
        {action}
      </div>
      <AccountFeedback message={message} error={error} />
    </div>
  );
}
