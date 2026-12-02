import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { PublicHeader } from './public-header';
import { PublicFooter } from '../public-footer/public-footer';
import { Section } from '../section/section';

const links = [
  { label: 'Overview', href: '#overview' },
  { label: 'Details', href: '#details' },
];
const meta = {
  title: 'Layout/Public shell',
  component: PublicHeader,
  args: { links },
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof PublicHeader>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const PageComposition: Story = {
  render: (args) => (
    <>
      <PublicHeader {...args} />
      <main>
        <Section id="overview" title="A shared section">
          <p>
            This composition is a development example. Product content is
            supplied by each feature.
          </p>
        </Section>
        <Section id="details" title="One layout at every size">
          <p>The same content wraps across desktop and mobile.</p>
        </Section>
      </main>
      <PublicFooter groups={[{ title: 'Example navigation', links }]} />
    </>
  ),
};
