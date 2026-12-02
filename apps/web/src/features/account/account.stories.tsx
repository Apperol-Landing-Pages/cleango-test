import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { AccountPreview } from './preview/account-preview';

const meta = {
  title: 'Account/Workspace',
  component: AccountPreview,
  parameters: { layout: 'fullscreen' },
  render: (args) => <AccountPreview key={JSON.stringify(args)} {...args} />,
} satisfies Meta<typeof AccountPreview>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Overview: Story = {};
export const SignIn: Story = { args: { screen: 'sign-in' } };
export const KeyEntered: Story = {
  args: { screen: 'sign-in', signInState: 'entered' },
};
export const SigningIn: Story = {
  args: { screen: 'sign-in', signInState: 'pending' },
};
export const InvalidKey: Story = {
  args: { screen: 'sign-in', signInState: 'invalid' },
};
export const SessionExpired: Story = {
  args: { screen: 'sign-in', signInState: 'expired' },
};
export const Logout: Story = { args: { dialog: 'logout' } };
export const RegenerateKey: Story = { args: { dialog: 'regenerate' } };
export const NoDevices: Story = { args: { deviceState: 'empty' } };
export const AddPhone: Story = { args: { dialog: 'add-phone' } };
export const PhoneConnected: Story = { args: { deviceState: 'connected' } };
export const DeviceLimit: Story = {
  args: { deviceState: 'limit', dialog: 'limit' },
};
export const RemoveDevice: Story = { args: { dialog: 'remove-device' } };
export const Downloads: Story = { args: { screen: 'downloads' } };
export const Subscription: Story = { args: { screen: 'subscription' } };
export const CancelSubscription: Story = {
  args: { screen: 'subscription', dialog: 'cancel' },
};
export const SubscriptionCancelled: Story = {
  args: { screen: 'subscription', subscription: 'cancelled' },
};
export const PaymentFailed: Story = {
  args: { screen: 'subscription', subscription: 'payment-failed' },
};
export const AppStore: Story = {
  args: { screen: 'subscription', subscription: 'apple' },
};
export const GooglePlay: Story = {
  args: { screen: 'subscription', subscription: 'google' },
};
export const NoSubscription: Story = {
  args: { screen: 'subscription', subscription: 'none' },
};
export const Billing: Story = { args: { screen: 'billing' } };
export const AddCard: Story = {
  args: { screen: 'billing', cardState: 'form' },
};
export const CardFilled: Story = {
  args: { screen: 'billing', cardState: 'filled' },
};
export const CardAdded: Story = {
  args: { screen: 'billing', cardState: 'added' },
};
export const RemoveCard: Story = {
  args: { screen: 'billing', cardState: 'added', dialog: 'remove-card' },
};
export const CardRemoved: Story = {
  args: { screen: 'billing', cardState: 'removed' },
};
export const NoCards: Story = {
  args: { screen: 'billing', cardState: 'empty' },
};
export const BillingHistory: Story = {
  args: { screen: 'billing', billingTab: 'history' },
};
export const EmptyHistory: Story = {
  args: { screen: 'billing', billingTab: 'history', emptyReceipts: true },
};
export const HistoryWithoutSubscription: Story = {
  args: { screen: 'billing', billingTab: 'history', subscription: 'none' },
};
export const DeleteAccount: Story = { args: { dialog: 'delete' } };
export const DeleteAppStoreAccount: Story = {
  args: { dialog: 'delete', subscription: 'apple' },
};
export const DeleteGooglePlayAccount: Story = {
  args: { dialog: 'delete', subscription: 'google' },
};
export const DeleteEndedSubscription: Story = {
  args: { dialog: 'delete', subscription: 'none' },
};
export const OperationError: Story = {
  args: { dialog: 'remove-device', failOperations: true },
};
