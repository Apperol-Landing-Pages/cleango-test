'use client';

import { useState } from 'react';
import { AppLink as Link } from '@/components/ui/link/app-link';
import { IconButton } from '@/components/ui/button/button';
import { Dialog } from '@/components/ui/dialog/dialog';
import type { NavigationItem } from './public-header';
import styles from './public-header.module.css';

export function MobileNav({ links }: { links: readonly NavigationItem[] }) {
  const [open, setOpen] = useState(false);
  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
      title="Menu"
      description="Explore HushVPN."
      closeLabel="Close menu"
      trigger={
        <IconButton variant="ghost" size="sm" label="Open menu">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </IconButton>
      }
    >
      <nav aria-label="Mobile navigation" className={styles.mobileLinks}>
        {links.map((link) => (
          <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </Link>
        ))}
      </nav>
    </Dialog>
  );
}
