import type { Metadata } from 'next';
import { Paywall, type PaywallContent } from '@/features/paywalls/paywall';

export const metadata: Metadata = {
  title: 'Your shows. Wherever you are',
  description: 'Start your HushVPN free trial.',
};

const content: PaywallContent = {
  title: 'Your shows. Wherever you are.',
  variantId: 'other-v2',
  media: { type: 'image', src: '/paywalls/other-v2/hero.png' },
  benefits: [
    'TV channels',
    'Live broadcasts',
    'Streaming platforms',
    'Watch abroad',
  ],
  offer: '3 days free',
  renewal: 'Then $9.99 per week. Renews until canceled.',
  paymentMethod: 'google',
  successPath: '/paywalls/Other-v2/success',
};

export default function OtherV2PaywallPage() {
  return <Paywall content={content} />;
}
