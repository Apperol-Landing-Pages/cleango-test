import type { Metadata } from 'next';
import { LegalPage } from '@/features/legal/legal-page';

export const metadata: Metadata = { title: 'Refund Policy' };

export default function RefundPage() {
  return <LegalPage kind="refund" />;
}
