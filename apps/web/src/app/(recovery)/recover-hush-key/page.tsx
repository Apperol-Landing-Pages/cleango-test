import type { Metadata } from 'next';
import { RecoveryPage } from '@/features/recovery/recovery-page';

export const metadata: Metadata = {
  title: 'Recover your Hush Key — HushVPN',
  description: 'Safe ways to restore access to your HushVPN account.',
};
export default function RecoverHushKeyPage() {
  return <RecoveryPage />;
}
