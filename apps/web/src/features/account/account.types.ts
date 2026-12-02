import type { ReactNode } from 'react';

// Presentation models, not a backend contract. No credential belongs in AccountView.
export type AccountPage = 'account' | 'downloads' | 'subscription' | 'billing';
export type SubscriptionSource = 'web' | 'apple' | 'google' | 'none';
export type SubscriptionState =
  'active' | 'cancelled' | 'payment-failed' | 'none';
export type DeviceView = { id: string; name: string; detail: string };
export type PaymentMethodView = {
  id: string;
  brand: string;
  last4: string;
  expiry: string;
  isDefault: boolean;
  canRemove: boolean;
};
export type ReceiptView = {
  id: string;
  date: string;
  description: string;
  amount: string;
  status: 'Paid' | 'Trial';
};
export type SubscriptionView = {
  source: SubscriptionSource;
  state: SubscriptionState;
  title: string;
  description: string;
  pricing: { amount: string; interval: string } | null;
  // Supplied by the adapter independently of renewal/payment scheduling.
  hasPremiumAccess: boolean;
  rows: {
    label: string;
    mobileLabel?: string;
    value: string;
    tone?: 'success' | 'warning' | 'error';
  }[];
  notice: { title: string; body: string; tone: 'info' | 'warning' | 'error' };
  primaryAction: {
    label: string;
    action:
      | 'change-plan'
      | 'reactivate'
      | 'manage-store'
      | 'get-premium'
      | 'update-card';
  };
  canCancel: boolean;
  accessUntil: string | null;
};
export type AccountView = {
  status: string;
  plan: string;
  renewal: string | null;
  memberSince: string;
  keyCreated: string;
  devices: DeviceView[];
  deviceLimit: number;
  // Backend must explicitly resolve store/deletion eligibility before integration.
  deletion: 'web' | 'apple' | 'google' | 'ended';
};
export type AccountNavigation = {
  label: string;
  href: string;
  page: AccountPage;
  icon: ReactNode;
};
export type DialogAction =
  | { kind: 'logout' }
  | { kind: 'regenerate' }
  | { kind: 'delete'; source: AccountView['deletion'] }
  | { kind: 'remove-device'; device: DeviceView }
  | { kind: 'remove-card'; card: PaymentMethodView; defaultCard: string }
  | { kind: 'cancel'; accessUntil: string }
  | { kind: 'add-phone' }
  | { kind: 'limit' };

export type AsyncFeedback = { pending: boolean; error: string | null };
