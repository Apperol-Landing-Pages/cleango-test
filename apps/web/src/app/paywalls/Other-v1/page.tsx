import type { Metadata } from 'next';
import { Paywall, type PaywallContent } from '@/features/paywalls/paywall';

export const metadata: Metadata = {
  title: 'Unlock more online',
  description: 'Start your HushVPN free trial.',
};

const content: PaywallContent = {
  title: 'Unlock more online.',
  variantId: 'other-v1',
  media: { type: 'image', src: '/paywalls/other-v1/hero.png' },
  benefits: [
    'Streaming services',
    'Live sports',
    'TV channels',
    'Music and more',
  ],
  offer: '3 days free',
  renewal: 'Then $9.99 per week. Renews until canceled.',
  paymentMethod: 'google',
  successPath: '/paywalls/Other-v1/success',
};

export default function OtherV1PaywallPage() {
  return <Paywall content={content} />;
}
