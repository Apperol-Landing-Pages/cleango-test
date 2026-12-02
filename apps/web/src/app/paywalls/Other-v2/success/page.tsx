import type { Metadata } from 'next';
import { SuccessScreen } from '@/features/paywalls/success-screen';

export const metadata: Metadata = {
  title: 'Your Hush Key',
  description: 'Your HushVPN free trial has started.',
};

export default function OtherV2PaywallSuccessPage() {
  return <SuccessScreen />;
}
