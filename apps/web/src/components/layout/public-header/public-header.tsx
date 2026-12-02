import { AppLink as Link } from '@/components/ui/link/app-link';
import { LinkButton } from '@/components/ui/button/button';
import Image from 'next/image';
import { Container } from '../container/container';
import { MobileNav } from './mobile-nav';
import styles from './public-header.module.css';

export type NavigationItem = { label: string; href: string };

const landingLinks = [
  { label: 'Overview', href: '#overview' },
  { label: 'Hush Key', href: '#hush-key' },
  { label: 'Security', href: '#security' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Support', href: '/help' },
] as const;

export function PublicHeader({
  links = landingLinks,
}: {
  links?: readonly NavigationItem[];
}) {
  return (
    <header className={styles.header} data-theme="light">
      <Container className={styles.inner}>
        <Link href="/" aria-label="HushVPN home" className={styles.brand}>
          <Image
            src="/brand/hush-logo.svg"
            width={262}
            height={41}
            alt="HushVPN"
            priority
          />
        </Link>
        <nav className={styles.desktop} aria-label="Main navigation">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className={styles.desktopActions}>
          <LinkButton variant="secondary" size="sm" href="/sign-in">
            Sign in
          </LinkButton>
          <LinkButton size="sm" href="/subscribe">
            Try for free
          </LinkButton>
        </div>
        <div className={styles.mobile}>
          <LinkButton size="sm" href="/subscribe">
            Try free
          </LinkButton>
          <MobileNav links={links} />
        </div>
      </Container>
    </header>
  );
}
