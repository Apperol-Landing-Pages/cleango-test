import type { Metadata } from 'next';
import { Paywall, type PaywallContent } from '@/features/paywalls/paywall';

export const metadata: Metadata = {
  title: 'Unlock Content',
  description: 'Start your HushVPN free trial.',
};

const content: PaywallContent = {
  title: 'Unlock Content',
  media: { type: 'video', src: '/paywalls/adult-v1/hero.mp4' },
  benefits: ['Streaming services', 'Online content', 'Websites for adults'],
  offer: '3 days free',
  renewal: 'Then $9.99 per week. Renews until canceled.',
  paymentMethod: 'google',
  successPath: '/paywalls/Adult-v1/success',
};

export default function AdultV1PaywallPage() {
  return <Paywall content={content} />;
}
