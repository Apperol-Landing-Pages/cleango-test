import type { Preview } from '@storybook/nextjs-vite';
import { Theme } from '../src/components/ui/theme/theme';
import '../src/styles/globals.css';

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Component theme',
      toolbar: {
        icon: 'paintbrush',
        items: ['light', 'dark'],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'light' },
  parameters: {
    layout: 'padded',
    nextjs: { appDirectory: true },
    a11y: { test: 'error' },
    controls: { expanded: true },
  },
  decorators: [
    (Story, context) => (
      <Theme theme={context.globals.theme === 'dark' ? 'dark' : 'light'}>
        <div
          style={{
            padding:
              context.parameters.layout === 'fullscreen' ? 0 : 'var(--space-6)',
          }}
        >
          <Story />
        </div>
      </Theme>
    ),
  ],
};

export default preview;
