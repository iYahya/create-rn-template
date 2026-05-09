import type commonEn from '@shared/i18n/locales/en/common.json';
import type authEn from '@shared/i18n/locales/en/auth.json';
import type exampleEn from '@shared/i18n/locales/en/example.json';

export type Locale = 'en' | 'ar';
export type Namespace = 'common' | 'auth' | 'example';

export type DefaultResources = {
  common: typeof commonEn;
  auth: typeof authEn;
  example: typeof exampleEn;
};

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'common';
    resources: DefaultResources;
  }
}
