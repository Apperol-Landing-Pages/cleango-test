import type { Metadata } from 'next';
import { Paywall, type PaywallContent } from '@/features/paywalls/paywall';

export const metadata: Metadata = {
  title: 'Unlimited amount of content',
  description: 'Start your HushVPN free trial.',
};

const content: PaywallContent = {
  title: 'Unlimited amount of content',
  variantId: 'adult-v4',
  media: {
    type: 'video',
    src: '/paywalls/adult-v4/hero.mp4',
    poster: '/paywalls/adult-v4/poster.jpg',
  },
  benefits: [
    'Adult sites, privately',
    'Your IP stays hidden',
    'Encrypted connection',
    'Zero activity logs',
  ],
  offer: '3 days free',
  renewal: 'Then $9.99 per week. Renews until canceled.',
  paymentMethod: 'google',
  successPath: '/paywalls/Adult-v4/success',
};

export default function AdultV4PaywallPage() {
  return <Paywall content={content} />;
}
