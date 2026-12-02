'use client';

import { useId, useRef, useState } from 'react';
import { Button } from '@/components/ui/button/button';
import { Input } from '@/components/ui/input/input';
import styles from '../account/account.module.css';

export function SignIn({
  onSignIn,
  onRecovery,
  onDownload,
  pending = false,
  error = null,
  initialValue = '',
}: {
  onSignIn: (key: string) => void;
  onRecovery: (trigger: HTMLButtonElement) => void;
  onDownload: () => void;
  pending?: boolean;
  error?: string | null;
  initialValue?: string;
}) {
  const id = useId();
  const [parts, setParts] = useState(() =>
    [0, 1, 2, 3].map((i) => initialValue.slice(i * 4, i * 4 + 4)),
  );
  const [visible, setVisible] = useState(false);
  const [validation, setValidation] = useState<string | null>(null);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const message = validation || error;
  function replaceKey(key: string) {
    setParts([0, 1, 2, 3].map((i) => key.slice(i * 4, i * 4 + 4)));
    inputs.current[3]?.focus();
    setValidation(null);
  }
  function update(index: number, value: string) {
    const digits = value.replace(/\D/g, '');
    // Password managers may fill the complete credential in a single field.
    if (digits.length === 16) {
      replaceKey(digits);
      return;
    }
    // Editing a full group must never overwrite the other three groups.
    if (digits.length > 4) return;
    setParts((current) =>
      current.map((part, i) => (i === index ? digits : part)),
    );
    if (digits.length === 4 && parts[index]!.length < 4)
      inputs.current[index + 1]?.focus();
    setValidation(null);
  }
  return (
    <div
      className={styles.signIn}
      data-pending={pending || undefined}
      data-error={Boolean(message) || undefined}
    >
      <h1>Sign in</h1>
      <p className={styles.signInIntro}>
        Enter your Hush Key to sign in. In the app, open Settings → My account →
        Hush Key.
      </p>
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          if (pending) return;
          if (parts.some((p) => p.length !== 4)) {
            setValidation('Enter all 16 digits of your Hush Key.');
            inputs.current[parts.findIndex((p) => p.length !== 4)]?.focus();
            return;
          }
          onSignIn(parts.join(''));
        }}
      >
        <fieldset className={styles.keyFieldset} disabled={pending}>
          <legend className="sr-only">Hush Key — 16 digits</legend>
          <div className={styles.keyInputs}>
            {parts.map((part, i) => (
              <div key={i}>
                <label className="sr-only" htmlFor={`${id}-${i}`}>
                  Hush Key digits {i * 4 + 1} to {i * 4 + 4}
                </label>
                <Input
                  id={`${id}-${i}`}
                  ref={(node) => {
                    inputs.current[i] = node;
                  }}
                  type={visible ? 'text' : 'password'}
                  inputMode="numeric"
                  autoComplete={i === 0 ? 'current-password' : 'off'}
                  name={`hush-key-${i + 1}`}
                  spellCheck={false}
                  value={part}
                  placeholder="0000"
                  aria-invalid={Boolean(message)}
                  aria-describedby={`${id}-feedback`}
                  onChange={(e) => update(i, e.target.value)}
                  onPaste={(e) => {
                    const digits = e.clipboardData
                      .getData('text')
                      .replace(/\D/g, '');
                    if (digits.length > 4) {
                      e.preventDefault();
                      if (digits.length === 16) replaceKey(digits);
                      else
                        setValidation('Paste all 16 digits of your Hush Key.');
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Backspace' && !part && i > 0)
                      inputs.current[i - 1]?.focus();
                  }}
                />
              </div>
            ))}
          </div>
        </fieldset>
        <div className={styles.keyHint}>
          <span role="status">
            {pending ? 'Checking your Hush Key…' : '16 digits'}
          </span>
          <button
            type="button"
            className={styles.textButton}
            disabled={pending}
            aria-pressed={visible}
            onClick={() => setVisible((v) => !v)}
          >
            {visible ? 'Hide key' : 'Show key'}
          </button>
        </div>
        <div id={`${id}-feedback`} className={styles.formError} role="alert">
          {message}
        </div>
        <Button
          type="submit"
          pending={pending}
          pendingLabel="Signing in…"
          className={styles.fullWidth}
        >
          Sign in
        </Button>
      </form>
      <button
        type="button"
        className={styles.textButton}
        disabled={pending}
        onClick={(e) => onRecovery(e.currentTarget)}
      >
        I lost my Hush Key
      </button>
      <p className={styles.newAccount}>
        New to HushVPN?{' '}
        <button
          type="button"
          className={styles.textButton}
          disabled={pending}
          onClick={onDownload}
        >
          Get the app
        </button>
      </p>
    </div>
  );
}
