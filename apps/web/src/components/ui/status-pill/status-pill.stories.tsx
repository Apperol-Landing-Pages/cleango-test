import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { StatusPill } from './status-pill';
import { Alert } from '../alert/alert';

const meta = {
  title: 'UI/Status',
  component: StatusPill,
  args: { children: 'Active', tone: 'success' },
  tags: ['autodocs'],
} satisfies Meta<typeof StatusPill>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Pill: Story = {};
export const Tones: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
      {(['success', 'neutral', 'subtle', 'warning', 'error'] as const).map(
        (tone) => (
          <StatusPill key={tone} tone={tone}>
            {tone}
          </StatusPill>
        ),
      )}
    </div>
  ),
};
export const ErrorMessage: Story = {
  render: () => (
    <Alert tone="error" title="Something went wrong">
      Please try again.
    </Alert>
  ),
};
