import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Accordion } from './accordion';

const meta = {
  title: 'UI/Accordion',
  component: Accordion,
  args: {
    items: [
      {
        id: 'first',
        title: 'First example question',
        content:
          'An example answer for testing the shared disclosure component.',
      },
      {
        id: 'second',
        title: 'A longer question that can wrap naturally on a narrow screen',
        content:
          'The answer keeps its full text and remains readable without horizontal scrolling.',
      },
    ],
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Accordion>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Expanded: Story = { args: { defaultValue: 'second' } };
export const Empty: Story = { args: { items: [] } };
