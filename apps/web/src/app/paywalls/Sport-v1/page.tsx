import type { Metadata } from 'next';
import { Paywall, type PaywallContent } from '@/features/paywalls/paywall';

export const metadata: Metadata = {
  title: 'Stay in the race',
  description: 'Start your HushVPN free trial.',
};

const content: PaywallContent = {
  title: 'Stay in the race.',
  variantId: 'sport-v1',
  media: {
    type: 'video',
    src: '/paywalls/sport-v1/hero.mp4',
    poster: '/paywalls/sport-v1/poster.jpg',
  },
  benefits: [
    'Live off-road racing',
    'Every round of the season',
    'Watch on all your devices',
    'Fast servers worldwide',
  ],
  offer: '3 days free',
  renewal: 'Then $9.99 per week. Renews until canceled.',
  paymentMethod: 'google',
  successPath: '/paywalls/Sport-v1/success',
};

export default function SportV1PaywallPage() {
  return <Paywall content={content} />;
}
