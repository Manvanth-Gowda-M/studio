'use client';

import { I18nProviderClient } from '@/locales/client';
import type { ReactNode } from 'react';

type Props = {
  locale: string;
  children: ReactNode;
};

export default function I18nProvider({ locale, children }: Props) {
  return (
    <I18nProviderClient locale={locale} >
      {children}
    </I18nProviderClient>
  );
}
