import type { Metadata } from 'next';
import { Paywall, type PaywallContent } from '@/features/paywalls/paywall';

export const metadata: Metadata = {
  title: 'All your sports channels',
  description: 'Start your HushVPN free trial.',
};

const content: PaywallContent = {
  title: 'All your sports channels.',
  variantId: 'sport-v2',
  media: { type: 'image', src: '/paywalls/sport-v2/hero.png' },
  benefits: [
    'Channels from around the world',
    'Live games and highlights',
    'Watch while traveling',
    'One key for up to 5 devices',
  ],
  offer: '3 days free',
  renewal: 'Then $9.99 per week. Renews until canceled.',
  paymentMethod: 'google',
  successPath: '/paywalls/Sport-v2/success',
};

export default function SportV2PaywallPage() {
  return <Paywall content={content} />;
}
