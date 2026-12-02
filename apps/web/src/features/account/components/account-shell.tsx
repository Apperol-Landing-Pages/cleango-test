'use client';

import {
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react';
import Image from 'next/image';
import { AppLink } from '@/components/ui/link/app-link';
import { Dialog } from '@/components/ui/dialog/dialog';
import { IconButton } from '@/components/ui/button/button';
import { Theme } from '@/components/ui/theme/theme';
import AccountIcon from '@/icons/generated/AccountIcon';
import DownloadIcon from '@/icons/generated/DownloadIcon';
import CrownIcon from '@/icons/generated/CrownIcon';
import CardIcon from '@/icons/generated/CardIcon';
import MenuIcon from '@/icons/generated/MenuIcon';
import type { AccountNavigation, AccountPage } from '../account.types';
import styles from '../account.module.css';

const navigation: AccountNavigation[] = [
  {
    label: 'Account',
    page: 'account',
    href: '/account',
    icon: <AccountIcon />,
  },
  {
    label: 'Downloads',
    page: 'downloads',
    href: '/account/downloads',
    icon: <DownloadIcon />,
  },
  {
    label: 'Subscription',
    page: 'subscription',
    href: '/account/subscription',
    icon: <CrownIcon />,
  },
  {
    label: 'Billing',
    page: 'billing',
    href: '/account/billing',
    icon: <CardIcon />,
  },
];

function AccountLogo() {
  return (
    <AppLink href="/" aria-label="HushVPN home" className={styles.logo}>
      <Image
        src="/brand/hush-logo-dark.svg"
        width={262}
        height={41}
        alt="HushVPN"
        priority
      />
    </AppLink>
  );
}

function HelpCard({
  onHelp,
}: {
  onHelp?: (trigger: HTMLAnchorElement) => void;
}) {
  return (
    <aside className={styles.helpCard} aria-label="Help">
      <h2>Need help?</h2>
      <p>Find answers in the Help Center or write to our support team.</p>
      <AppLink
        href="/help"
        onClick={
          onHelp
            ? (e) => {
                e.preventDefault();
                onHelp(e.currentTarget);
              }
            : undefined
        }
      >
        Go to Help Center →
      </AppLink>
    </aside>
  );
}

export function AccountShell({
  children,
  page,
  showBilling = true,
  onNavigate,
  onLogout,
  onHelp,
  onDocument,
}: {
  children: ReactNode;
  page?: AccountPage;
  showBilling?: boolean;
  onNavigate?: (page: AccountPage) => void;
  onLogout?: (trigger: HTMLElement) => void;
  onHelp?: (trigger: HTMLAnchorElement) => void;
  onDocument?: (
    document: 'Privacy Policy' | 'Terms of Service',
    trigger: HTMLAnchorElement,
  ) => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const mainRef = useRef<HTMLElement>(null);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const navigating = useRef(false);
  const previousPage = useRef(page);
  useLayoutEffect(() => {
    if (previousPage.current === page) return;
    previousPage.current = page;
    mainRef.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [page]);
  function navigate(event: MouseEvent<HTMLAnchorElement>, next: AccountPage) {
    setMenuOpen(false);
    if (onNavigate) {
      event.preventDefault();
      onNavigate(next);
      navigating.current = menuOpen;
      if (page === next) {
        mainRef.current?.focus({ preventScroll: true });
        window.scrollTo(0, 0);
      }
    }
  }
  const links = (
    <nav aria-label="Account navigation" className={styles.navigation}>
      {navigation
        .filter((item) => showBilling || item.page !== 'billing')
        .map((item) => (
          <a
            key={item.page}
            href={item.href}
            aria-current={page === item.page ? 'page' : undefined}
            onClick={(e) => navigate(e, item.page)}
          >
            {item.icon}
            {item.label}
          </a>
        ))}
    </nav>
  );
  return (
    <Theme theme="dark">
      <div className={styles.shell}>
        <header className={styles.header}>
          <a className="skip-link" href="#account-content">
            Skip to content
          </a>
          <div className={styles.headerInner}>
            <AccountLogo />
            <div className={styles.headerLinks}>
              <AppLink
                href="/help"
                onClick={
                  onHelp
                    ? (e) => {
                        e.preventDefault();
                        onHelp(e.currentTarget);
                      }
                    : undefined
                }
              >
                Support
              </AppLink>
              {page && (
                <button
                  type="button"
                  onClick={(e) => onLogout?.(e.currentTarget)}
                >
                  Log out
                </button>
              )}
            </div>
            {page && (
              <div className={styles.mobileMenu}>
                <Dialog
                  title="My account"
                  appearance="account-menu"
                  headingContent={<AccountLogo />}
                  closeLabel="Close account menu"
                  description="Manage your account, devices and subscription."
                  open={menuOpen}
                  onOpenChange={setMenuOpen}
                  onCloseAutoFocus={(e) => {
                    if (navigating.current) {
                      e.preventDefault();
                      mainRef.current?.focus();
                      navigating.current = false;
                    }
                  }}
                  trigger={
                    <IconButton
                      ref={menuTriggerRef}
                      variant="ghost"
                      label="Open account menu"
                    >
                      <MenuIcon />
                    </IconButton>
                  }
                >
                  {links}
                  <div className={styles.menuFooter}>
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        requestAnimationFrame(() => {
                          const target =
                            menuTriggerRef.current ?? mainRef.current;
                          if (target) onLogout?.(target);
                        });
                      }}
                    >
                      Log out
                    </button>
                    <AppLink
                      href="/help"
                      onClick={
                        onHelp
                          ? (e) => {
                              e.preventDefault();
                              onHelp(e.currentTarget);
                            }
                          : undefined
                      }
                    >
                      Support
                    </AppLink>
                  </div>
                </Dialog>
              </div>
            )}
          </div>
        </header>
        <div className={page ? styles.workspace : styles.authWorkspace}>
          {page && (
            <aside className={styles.sidebar} aria-label="Account sidebar">
              <p className={styles.eyebrow}>My account</p>
              {links}
              <HelpCard {...(onHelp ? { onHelp } : {})} />
            </aside>
          )}
          <main
            id="account-content"
            ref={mainRef}
            tabIndex={-1}
            className={styles.main}
          >
            {children}
            {page && (
              <div className={styles.mobileHelp}>
                <HelpCard {...(onHelp ? { onHelp } : {})} />
              </div>
            )}
          </main>
        </div>
        <footer className={styles.footer}>
          <div>
            <a className={styles.supportLink} href="mailto:support@hushvpn.com">
              support@hushvpn.com
            </a>
            <nav aria-label="Legal">
              {(['Privacy Policy', 'Terms of Service'] as const).map(
                (label, i) => (
                  <a
                    key={label}
                    href={i === 0 ? '/privacy' : '/terms'}
                    onClick={
                      onDocument
                        ? (e) => {
                            e.preventDefault();
                            onDocument(label, e.currentTarget);
                          }
                        : undefined
                    }
                  >
                    {label}
                  </a>
                ),
              )}
            </nav>
          </div>
        </footer>
      </div>
    </Theme>
  );
}
