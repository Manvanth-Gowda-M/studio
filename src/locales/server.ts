import { createI18nServer } from 'next-international/server';
 
export const { getI18n, getScopedI18n, getCurrentLocale, getStaticParams } = createI18nServer({
  en: () => import('./en'),
  hi: () => import('./hi'),
  kn: () => import('./kn'),
  ta: () => import('./ta'),
  te: () => import('./te'),
});
