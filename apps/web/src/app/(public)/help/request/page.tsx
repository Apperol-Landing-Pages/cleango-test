import type { Metadata } from 'next';
import { HelpRequest } from '@/features/help/help-request';

export const metadata: Metadata = { title: 'Submit a request — HushVPN' };
export default function RequestPage() {
  return <HelpRequest />;
}
