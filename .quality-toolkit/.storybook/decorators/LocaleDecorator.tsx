import type { Decorator } from '@storybook/react';
import React from 'react';


const LOCALES = {
  'es-AR': { label: 'Español (AR)', dir: 'ltr', lang: 'es-AR' },
  'en': { label: 'English', dir: 'ltr', lang: 'en' },
  'fr': { label: 'Français', dir: 'ltr', lang: 'fr' },
  'pt-BR': { label: 'Português (BR)', dir: 'ltr', lang: 'pt-BR' },
} as const;

export const LocaleDecorator: Decorator = (Story, context) => {
  const locale = (context.globals.locale as keyof typeof LOCALES) || 'es-AR';
  const localeInfo = LOCALES[locale] || LOCALES['es-AR'];

  return (
    <div dir={localeInfo.dir} lang={localeInfo.lang}>
      <div data-testid="storybook-locale" data-locale={locale}>
        <Story />
      </div>
    </div>
  );
};