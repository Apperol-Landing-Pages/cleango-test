import type { Metadata } from 'next';
import { Paywall, type PaywallContent } from '@/features/paywalls/paywall';

export const metadata: Metadata = {
  title: 'Private time, kept private',
  description: 'Start your HushVPN free trial.',
};

const content: PaywallContent = {
  title: 'Private time, kept private.',
  variantId: 'adult-v3',
  media: {
    type: 'video',
    src: '/paywalls/adult-v3/hero.mp4',
    poster: '/paywalls/adult-v3/poster.jpg',
  },
  benefits: [
    'Hidden from your network',
    'No logs of what you watch',
    'Private on public Wi-Fi',
    'Discreet on every device',
  ],
  offer: '3 days free',
  renewal: 'Then $9.99 per week. Renews until canceled.',
  paymentMethod: 'google',
  successPath: '/paywalls/Adult-v3/success',
};

export default function AdultV3PaywallPage() {
  return <Paywall content={content} />;
}
