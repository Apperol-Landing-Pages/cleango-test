'use client';

import { useState, type FormEvent } from 'react';
import { AppLink } from '@/components/ui/link/app-link';
import styles from './help.module.css';

type Errors = Partial<
  Record<'email' | 'topic' | 'subject' | 'description' | 'privacy', string>
>;

export function HelpRequest() {
  const [platform, setPlatform] = useState<'iOS' | 'Android'>('iOS');
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState('');

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const next: Errors = {};
    const email = String(data.get('email') ?? '').trim();
    if (!/^\S+@\S+\.\S+$/.test(email))
      next.email = 'Enter a valid email address.';
    if (!data.get('topic')) next.topic = 'Choose a topic.';
    if (String(data.get('subject') ?? '').trim().length < 4)
      next.subject = 'Add a short subject.';
    if (String(data.get('description') ?? '').trim().length < 20)
      next.description = 'Describe the issue in at least 20 characters.';
    if (!data.get('privacy'))
      next.privacy =
        'Confirm that the request does not contain your full Hush Key.';
    setErrors(next);
    setStatus('');
    if (Object.keys(next).length) {
      requestAnimationFrame(() =>
        form.querySelector<HTMLElement>('input, select, textarea')?.focus(),
      );
      return;
    }
    const subject = encodeURIComponent(
      `[${platform}] ${String(data.get('subject'))}`,
    );
    const body = encodeURIComponent(
      `Topic: ${String(data.get('topic'))}\nPlatform: ${platform}\n\n${String(data.get('description'))}`,
    );
    setStatus('Opening your email app. Review the request before sending.');
    window.location.href = `mailto:support@hushvpn.com?subject=${subject}&body=${body}`;
  }

  return (
    <div className={styles.helpPage}>
      <header className={styles.requestHero}>
        <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
          <AppLink href="/help">Help Center</AppLink>
          <span aria-hidden="true">›</span>
          <span>Submit a request</span>
        </nav>
        <h1>Submit a request</h1>
        <p>Tell us what happened and we’ll help you sort it out.</p>
      </header>
      <div className={styles.requestLayout}>
        <form className={styles.requestForm} noValidate onSubmit={submit}>
          <Field
            label="Email for reply *"
            error={errors.email}
            hint="We only use it to reply to this request."
          >
            <input
              name="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
            />
          </Field>
          <Field label="Topic *" error={errors.topic}>
            <select name="topic" defaultValue="">
              <option value="" disabled>
                Choose a topic
              </option>
              <option>Hush Key & devices</option>
              <option>Connection & speed</option>
              <option>Subscription & billing</option>
              <option>Cancellation & refunds</option>
              <option>Privacy & security</option>
            </select>
          </Field>
          <fieldset className={styles.platform}>
            <legend>Platform</legend>
            <div>
              {(['iOS', 'Android'] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={platform === item}
                  onClick={() => setPlatform(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </fieldset>
          <Field label="Subject *" error={errors.subject}>
            <input name="subject" placeholder="Briefly describe the issue" />
          </Field>
          <Field label="Description *" error={errors.description}>
            <textarea
              name="description"
              placeholder="What happened? What did you expect? Add any steps that help us reproduce the issue."
            />
          </Field>
          <Field label="Attachments">
            <input
              name="attachments"
              type="file"
              multiple
              accept="image/*,.txt,.log"
            />
            <span className={styles.fileHint}>
              Screenshots, TXT or LOG · 10 MB maximum
            </span>
          </Field>
          <label className={styles.confirm}>
            <input
              name="privacy"
              type="checkbox"
              aria-invalid={Boolean(errors.privacy)}
            />
            <span>
              I confirm this request does not include my full Hush Key.
            </span>
          </label>
          {errors.privacy && (
            <p className={styles.fieldError} role="alert">
              {errors.privacy}
            </p>
          )}
          <div className={styles.requestActions}>
            <button type="submit">Submit request</button>
            <span>Your email app will open so you can review and send.</span>
          </div>
          <p className={styles.formStatus} role="status">
            {status}
          </p>
        </form>
        <aside className={styles.requestAside}>
          <div className={styles.statusCard}>
            <strong>
              <span />
              Support is online
            </strong>
            <p>We usually reply within one business day.</p>
          </div>
          <div className={styles.beforeWrite}>
            <h2>Before you write</h2>
            <p>These answers may help right away.</p>
            <AppLink href="/help/hush-key-devices/lost-hush-key">
              What if I lose my Hush Key? →
            </AppLink>
            <AppLink href="/help/connection-speed/slow-connection">
              Why is my connection slow? →
            </AppLink>
            <AppLink href="/help/cancellation-refunds/cancel-free-trial">
              How do I cancel my free trial? →
            </AppLink>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Field({
  label,
  hint,
  error,
  children,
}: {
  label: string;
  hint?: string | undefined;
  error?: string | undefined;
  children: React.ReactNode;
}) {
  return (
    <label className={styles.requestField}>
      <span>{label}</span>
      {children}
      {hint && <small>{hint}</small>}
      {error && <em role="alert">{error}</em>}
    </label>
  );
}
