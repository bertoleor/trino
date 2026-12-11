import '../src/app/globals.css';

import { LocaleDecorator } from './decorators/LocaleDecorator';
import type { Preview } from '@storybook/react';
import { ProvidersDecorator } from './decorators/ProvidersDecorator';
import React from 'react';
import type { ReactNode } from 'react';
import { StyleDecorator } from './decorators/StyleDecorator';
import { ThemeDecorator } from './decorators/ThemeDecorator';



const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: 'light',
      values: [
        { name: 'light', value: '#FFF8E8' },
        { name: 'dark', value: '#17141B' },
        { name: 'white', value: '#FFFFFF' },
      ],
    },
    layout: 'centered',
    actions: { argTypesRegex: '^on[A-Z].*' },
    nextjs: {
      appDirectory: true,
    },
  },
  decorators: [
    StyleDecorator,
    ThemeDecorator,
    LocaleDecorator,
    ProvidersDecorator,
  ],
  globalTypes: {
    locale: {
      name: 'Locale',
      description: 'Internationalization locale',
      defaultValue: 'es-AR',
      toolbar: {
        icon: 'globe',
        items: [
          { value: 'es-AR', title: 'Español (AR)' },
          { value: 'en', title: 'English' },
          { value: 'fr', title: 'Français' },
          { value: 'pt-BR', title: 'Português (BR)' },
        ],
        dynamicTitle: true,
      },
    },
    theme: {
      name: 'Theme',
      description: 'Global theme for components',
      defaultValue: 'light',
      toolbar: {
        icon: 'circlehollow',
        items: ['light', 'dark'],
        dynamicTitle: true,
      },
    },
  },
  tags: ['autodocs'],
};

export default preview;