import React, { useMemo } from 'react';
import type { Decorator } from '@storybook/react';

export const ThemeDecorator: Decorator = (Story, context) => {
  const theme = context.globals.theme || 'light';
  
  const themeStyles = useMemo(() => ({
    light: {
      '--surface-base': '#FFF8E8',
      '--surface-strong': '#17141B',
      '--text-primary': '#17141B',
      '--text-inverse': '#FFF8E8',
      '--background': '#FFF8E8',
      '--text': '#17141B',
    },
    dark: {
      '--surface-base': '#17141B',
      '--surface-strong': '#FFF8E8',
      '--text-primary': '#FFF8E8',
      '--text-inverse': '#17141B',
      '--background': '#17141B',
      '--text': '#FFF8E8',
    },
  }, []);

  const style = themeStyles[theme as keyof typeof themeStyles];

  return (
    <div style={{ ...style, minHeight: '100vh', transition: 'background-color 0.2s, color 0.2s' }}>
      <Story />
    </div>
  );
};