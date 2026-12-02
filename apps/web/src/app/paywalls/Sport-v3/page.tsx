import type { Metadata } from 'next';
import { Paywall, type PaywallContent } from '@/features/paywalls/paywall';

export const metadata: Metadata = {
  title: 'Never miss the race',
  description: 'Start your HushVPN free trial.',
};

const content: PaywallContent = {
  title: 'Never miss the race.',
  variantId: 'sport-v3',
  media: { type: 'image', src: '/paywalls/sport-v3/hero.png' },
  benefits: [
    'Every race, live',
    'Watch from any country',
    'Smooth HD streams',
    'Secure connection',
  ],
  offer: '3 days free',
  renewal: 'Then $9.99 per week. Renews until canceled.',
  paymentMethod: 'google',
  successPath: '/paywalls/Sport-v3/success',
};

export default function SportV3PaywallPage() {
  return <Paywall content={content} />;
}
