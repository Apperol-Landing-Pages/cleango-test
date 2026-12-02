import type { Metadata } from 'next';
import { Paywall, type PaywallContent } from '@/features/paywalls/paywall';

export const metadata: Metadata = {
  title: 'Go quiet online',
  description: 'Start your HushVPN free trial.',
};

const content: PaywallContent = {
  title: 'Go quiet online.',
  media: { type: 'image', src: '/paywalls/main/hero.png' },
  benefits: [
    '60+ server locations',
    'One key for up to 5 devices',
    'Zero activity logs',
  ],
  offer: '3 days free',
  renewal: 'Then $9.99 per week. Renews until canceled.',
  paymentMethod: 'apple',
  successPath: '/paywalls/main/success',
};

export default function MainPaywallPage() {
  return <Paywall content={content} />;
}
