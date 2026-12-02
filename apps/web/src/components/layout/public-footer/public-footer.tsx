import Image from 'next/image';
import type { ReactNode } from 'react';
import { AppLink as Link } from '@/components/ui/link/app-link';
import type { NavigationItem } from '../public-header/public-header';
import styles from './public-footer.module.css';

type FooterGroup = { title: string; links: readonly NavigationItem[] };

const defaultGroups: readonly FooterGroup[] = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '/#features' },
      { label: 'Hush Key', href: '/#hush-key' },
      { label: 'Security', href: '/#security' },
      { label: 'Pricing', href: '/#pricing' },
    ],
  },
  {
    title: 'Download',
    links: [
      { label: 'iPhone', href: '/#download' },
      { label: 'Android', href: '/#download' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Help Center', href: '/help' },
      { label: 'Contact us', href: '/help/request' },
      { label: 'Restore purchase', href: '/sign-in' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Use', href: '/terms' },
      { label: 'Subscription terms', href: '/terms' },
    ],
  },
] as const;

export function PublicFooter({
  groups = defaultGroups,
  legalNote,
  year = 2026,
}: {
  groups?: readonly FooterGroup[];
  legalNote?: ReactNode;
  year?: number;
}) {
  return (
    <footer data-theme="light" className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <Link href="/" className={styles.logo}>
              <Image
                src="/brand/hush-logo.svg"
                alt="HushVPN"
                width={262}
                height={41}
                loading="eager"
              />
            </Link>
            <p>
              Private by design.
              <br />
              Your freedom on the internet.
            </p>
            <div className={styles.stores}>
              <Link href="/#download">
                <Image
                  src="/brand/app-store.svg"
                  alt="Download on the App Store"
                  width={150}
                  height={50}
                  loading="eager"
                />
              </Link>
              <Link href="/#download">
                <Image
                  src="/brand/google-play.svg"
                  alt="Get it on Google Play"
                  width={163}
                  height={50}
                  loading="eager"
                />
              </Link>
            </div>
          </div>
          <nav className={styles.groups} aria-label="Footer navigation">
            {groups.map((group) => (
              <div key={group.title}>
                <h2>{group.title}</h2>
                <ul>
                  {group.links.map((link) => (
                    <li key={`${group.title}-${link.href}-${link.label}`}>
                      <Link href={link.href}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className={styles.legal}>
          {legalNote ?? (
            <p>
              3‑day free trial converts to a weekly subscription at $9.99/week
              unless cancelled at least 24 hours before the trial ends. Payment
              is charged where you subscribed — our website, the App Store or
              Google Play. Cancel in your HushVPN account if you subscribed on
              the web, otherwise in the App Store or Google Play.
            </p>
          )}
        </div>
        <div className={styles.bottom}>
          <p>© {year} HushVPN. All rights reserved.</p>
          <span className={styles.locale}>English</span>
        </div>
      </div>
    </footer>
  );
}
