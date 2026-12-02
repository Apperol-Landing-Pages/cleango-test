import type { Metadata } from 'next';
import { HelpHome } from '@/features/help/help-home';

export const metadata: Metadata = {
  title: 'Help Center — HushVPN',
  description: 'HushVPN guides, answers and support.',
};
export default function HelpPage() {
  return <HelpHome />;
}
