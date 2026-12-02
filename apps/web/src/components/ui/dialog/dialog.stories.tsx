import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Dialog } from './dialog';
import { Button } from '../button/button';
import { FormField } from '../input/input';

const meta = {
  title: 'UI/Dialog',
  component: Dialog,
  args: {
    trigger: <Button>Open dialog</Button>,
    title: 'Example dialog',
    description: 'Check focus, keyboard navigation and the mobile layout.',
    children: (
      <FormField id="example-name" label="Display name" placeholder="Example" />
    ),
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Dialog>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const LongContent: Story = {
  args: {
    children: (
      <div style={{ display: 'grid', gap: 'var(--space-6)' }}>
        {Array.from({ length: 12 }, (_, index) => (
          <p key={index}>
            Long example content checks that a dialog scrolls within the
            viewport and its controls remain reachable.
          </p>
        ))}
      </div>
    ),
  },
};
