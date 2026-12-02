import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Button, IconButton, LinkButton } from './button';
import CopyIcon from '@/icons/generated/CopyIcon';

const meta = {
  title: 'UI/Button',
  component: Button,
  args: { children: 'Continue', onClick: () => undefined },
  tags: ['autodocs'],
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Primary: Story = {};
export const Secondary: Story = { args: { variant: 'secondary' } };
export const Danger: Story = {
  args: { variant: 'danger', children: 'Remove device' },
};
export const Pending: Story = { args: { pending: true } };
export const Disabled: Story = { args: { disabled: true } };
export const LongLabel: Story = {
  args: { children: 'Continue with this subscription option' },
};
export const Icon: Story = {
  render: () => (
    <IconButton variant="secondary" label="Copy example">
      <CopyIcon />
    </IconButton>
  ),
};
export const Navigation: Story = {
  render: () => <LinkButton href="#example">View example</LinkButton>,
};
