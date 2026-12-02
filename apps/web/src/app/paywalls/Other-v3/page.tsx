import type { Metadata } from 'next';
import { Paywall, type PaywallContent } from '@/features/paywalls/paywall';

export const metadata: Metadata = {
  title: 'Keep browsing private',
  description: 'Start your HushVPN free trial.',
};

const content: PaywallContent = {
  title: 'Keep browsing private.',
  variantId: 'other-v3',
  media: { type: 'image', src: '/paywalls/other-v3/hero.png' },
  benefits: [
    'Hide your IP address',
    'Encrypt your connection',
    'Safer Wi-Fi',
    'No tracking',
  ],
  offer: '3 days free',
  renewal: 'Then $9.99 per week. Renews until canceled.',
  paymentMethod: 'google',
  successPath: '/paywalls/Other-v3/success',
};

export default function OtherV3PaywallPage() {
  return <Paywall content={content} />;
}
