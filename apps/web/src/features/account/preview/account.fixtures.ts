import type {
  AccountView,
  PaymentMethodView,
  ReceiptView,
  SubscriptionView,
} from '../account.types';

// Synthetic Storybook-only data. These modules must never be imported by app routes.
export const previewKey = '0000111122223333';
export const previewNewKey = '4444555566667777';
export const accountFixture: AccountView = {
  status: 'Premium',
  plan: 'Weekly',
  renewal: '20.11.2026',
  memberSince: '06.11.2026',
  keyCreated: '06.11.2026',
  deviceLimit: 5,
  deletion: 'web',
  devices: [
    {
      id: 'demo-iphone',
      name: 'iPhone 15 Pro',
      detail: 'iOS 18 · This device · Active now',
    },
    {
      id: 'demo-galaxy',
      name: 'Samsung Galaxy S24',
      detail: 'Android 15 · Last active 2 days ago',
    },
  ],
};
export const cardsFixture: PaymentMethodView[] = [
  {
    id: 'demo-visa',
    brand: 'Visa',
    last4: '7398',
    expiry: '08/28',
    isDefault: true,
    canRemove: false,
  },
];
export const newCardFixture: PaymentMethodView = {
  id: 'demo-mastercard',
  brand: 'Mastercard',
  last4: '4242',
  expiry: '11/29',
  isDefault: true,
  canRemove: false,
};
export const receiptsFixture: ReceiptView[] = [
  {
    id: 'demo-receipt-1',
    date: '13.11.2026',
    description: 'HushVPN Premium · Weekly',
    amount: '$9.99',
    status: 'Paid',
  },
  {
    id: 'demo-receipt-2',
    date: '06.11.2026',
    description: 'HushVPN Premium · Weekly',
    amount: '$9.99',
    status: 'Paid',
  },
  {
    id: 'demo-receipt-3',
    date: '03.11.2026',
    description: 'Free trial · 3 days',
    amount: '$0.00',
    status: 'Trial',
  },
];
export type SubscriptionScenario =
  'active' | 'cancelled' | 'payment-failed' | 'apple' | 'google' | 'none';
export function subscriptionFixture(
  scenario: SubscriptionScenario,
  paymentMethod: PaymentMethodView | null,
): SubscriptionView {
  const store = scenario === 'apple' || scenario === 'google';
  const name = scenario === 'apple' ? 'App Store' : 'Google Play';
  const state = store ? 'active' : scenario;
  return {
    source: store ? scenario : scenario === 'none' ? 'none' : 'web',
    state,
    title: scenario === 'none' ? 'Free plan' : 'HushVPN Premium',
    description:
      scenario === 'none'
        ? 'Subscribe to use HushVPN on up to 5 of your phones.'
        : store
          ? `Weekly plan · billed by ${scenario === 'apple' ? 'Apple' : name}`
          : scenario === 'cancelled'
            ? 'Weekly plan · up to 5 devices'
            : 'Weekly plan · up to 5 devices',
    pricing:
      scenario === 'none' ? null : { amount: '$9.99', interval: 'per week' },
    hasPremiumAccess: scenario !== 'none',
    accessUntil: scenario === 'none' ? null : '20.11.2026',
    canCancel: scenario === 'active' || scenario === 'payment-failed',
    rows:
      scenario === 'none'
        ? [
            { label: 'Status', value: 'No active subscription' },
            { label: 'Previous plan', value: 'Weekly · ended 03.11.2026' },
          ]
        : [
            {
              label: 'Status',
              value:
                scenario === 'cancelled'
                  ? 'Cancelled'
                  : scenario === 'payment-failed'
                    ? 'Payment failed'
                    : 'Active',
              tone:
                scenario === 'payment-failed'
                  ? 'error'
                  : scenario === 'cancelled'
                    ? 'warning'
                    : 'success',
            },
            {
              label: 'Subscription type',
              mobileLabel: 'Type',
              value: store ? name : 'Web',
            },
            {
              label:
                scenario === 'cancelled'
                  ? 'Premium until'
                  : scenario === 'payment-failed'
                    ? 'Next attempt'
                    : 'Next payment',
              value:
                scenario === 'cancelled'
                  ? '20.11.2026'
                  : scenario === 'payment-failed'
                    ? '18.11.2026'
                    : '20.11.2026',
            },
            {
              label: 'Payment method',
              mobileLabel: 'Payment',
              value: store
                ? name
                : paymentMethod
                  ? `${paymentMethod.brand} •••• ${paymentMethod.last4}${scenario === 'payment-failed' && paymentMethod.id === 'demo-visa' ? ' · declined' : ''}`
                  : 'No payment method',
            },
          ],
    primaryAction: store
      ? { label: `Manage in ${name} ↗`, action: 'manage-store' }
      : scenario === 'none'
        ? { label: 'Get Premium', action: 'get-premium' }
        : scenario === 'payment-failed'
          ? { label: 'Update payment method', action: 'update-card' }
          : scenario === 'cancelled'
            ? { label: 'Reactivate subscription', action: 'reactivate' }
            : { label: 'Change plan', action: 'change-plan' },
    notice: store
      ? {
          title: `Billed by ${scenario === 'apple' ? 'Apple' : name}`,
          body: `We can’t change or cancel ${name} subscriptions. Manage your subscription in your ${scenario === 'apple' ? 'Apple ID' : 'Google Play'} account settings.`,
          tone: 'info',
        }
      : scenario === 'cancelled'
        ? {
            title: 'Subscription cancelled',
            body: 'You won’t be charged again. Premium stays active until 20.11.2026 — reactivate anytime before or after that.',
            tone: 'warning',
          }
        : scenario === 'payment-failed'
          ? {
              title: 'We couldn’t charge your card',
              body: 'Premium stays on for 7 more days while we retry. Update your card to keep your devices protected.',
              tone: 'error',
            }
          : scenario === 'none'
            ? {
                title: 'Subscribed in the App Store or Google Play?',
                body: 'Store subscriptions are linked to your Hush Key when you buy in the app. If yours doesn’t show here, open HushVPN on that phone and tap Restore purchase.',
                tone: 'info',
              }
            : {
                title: 'Subscribed in the App Store or Google Play?',
                body: 'Store subscriptions are managed in your Apple ID or Google Play account settings — we can’t change or cancel them from here.',
                tone: 'info',
              },
  };
}
