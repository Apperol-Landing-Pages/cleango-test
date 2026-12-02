import type { Metadata } from 'next';
import { Paywall, type PaywallContent } from '@/features/paywalls/paywall';

export const metadata: Metadata = {
  title: 'Go quiet online',
  description: 'Start your HushVPN free trial.',
};

const content: PaywallContent = {
  title: 'Go quiet online.',
  variantId: 'adult-v2',
  media: { type: 'image', src: '/paywalls/adult-v2/hero.png' },
  benefits: [
    'Streaming services',
    'Online content',
    'Social Media',
    'Websites for adults',
  ],
  offer: '3 days free',
  renewal: 'Then $9.99 per week. Renews until canceled.',
  paymentMethod: 'continue',
  successPath: '/paywalls/Adult-v2/success',
};

export default function AdultV2PaywallPage() {
  return <Paywall content={content} />;
}
