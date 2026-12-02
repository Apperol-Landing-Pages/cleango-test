'use client';

import { createContext, useContext, type ReactNode } from 'react';

export type ThemeName = 'light' | 'dark';
const ThemeContext = createContext<ThemeName>('light');

export function Theme({
  theme,
  children,
}: {
  theme: ThemeName;
  children: ReactNode;
}) {
  return (
    <ThemeContext.Provider value={theme}>
      <div
        data-theme={theme}
        style={{
          background: 'var(--color-background)',
          color: 'var(--color-text)',
        }}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
