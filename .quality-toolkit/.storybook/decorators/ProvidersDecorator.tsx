import React from 'react';
import type { Decorator } from '@storybook/react';

export const ProvidersDecorator: Decorator = (Story) => (
  <Providers>
    <Story />
  </Providers>
);

function Providers({ children }: { children: React.ReactNode }) {
  return (
    <React.StrictMode>
      {/* Theme Provider would go here */}
      {/* Auth Provider would go here */}
      {/* Query Client Provider would go here */}
      <div data-testid="storybook-providers">
        {children}
      </div>
    </React.StrictMode>
  );
}