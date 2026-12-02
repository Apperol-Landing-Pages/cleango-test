import type { ReactNode } from 'react';
import { PublicHeader } from '@/components/layout/public-header/public-header';
import { PublicFooter } from '@/components/layout/public-footer/public-footer';

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <PublicHeader />
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <PublicFooter />
    </>
  );
}
