import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { FormField } from './input';

const meta = {
  title: 'UI/Form field',
  component: FormField,
  args: {
    id: 'email',
    label: 'Email address',
    type: 'email',
    autoComplete: 'email',
    placeholder: 'you@example.com',
    hint: 'Use an address where you can receive a reply.',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof FormField>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Error: Story = {
  args: { error: 'Enter a valid email address.', defaultValue: 'invalid' },
};
export const Disabled: Story = { args: { disabled: true } };
export const LongHint: Story = {
  args: {
    hint: 'This longer explanation checks that help text wraps without clipping the field or moving its label away from the input.',
  },
};
