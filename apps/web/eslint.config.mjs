import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier/flat';

const previewImportRestriction = {
  group: [
    '**/preview',
    '**/preview/**',
    '**/*.fixtures',
    '**/*.fixtures.*',
    '**/*.stories',
    '**/*.stories.*',
  ],
  message:
    'Synthetic previews and fixtures belong in Storybook or tests, never runtime code.',
};

export default defineConfig([
  ...nextVitals,
  ...nextTypescript,
  prettier,
  {
    files: ['src/**/*.{ts,tsx}'],
    ignores: ['src/**/*.stories.tsx', 'src/**/*.test.tsx', 'src/**/preview/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [previewImportRestriction],
        },
      ],
    },
  },
  {
    files: ['src/components/ui/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            previewImportRestriction,
            {
              group: ['@/features', '@/features/**', '@/server', '@/server/**'],
              message:
                'UI primitives receive props and callbacks; domain and server code belong above this layer.',
            },
          ],
        },
      ],
    },
  },
  globalIgnores([
    '.next/**',
    'next-env.d.ts',
    'src/icons/generated/**',
    'storybook-static/**',
    'test-results/**',
    'playwright-report/**',
  ]),
]);
