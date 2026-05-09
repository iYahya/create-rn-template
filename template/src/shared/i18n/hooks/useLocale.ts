import { useCallback, useMemo } from 'react';
import { I18nManager } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useLocaleStore } from '@shared/i18n/store/localeStore';
import type { Locale } from '@shared/i18n/types/i18n.types';

type UseLocaleReturn = {
  locale: Locale;
  setLocale: (locale: Locale) => Promise<void>;
  t: ReturnType<typeof useTranslation>['t'];
  isRTL: boolean;
};

export const useLocale = (): UseLocaleReturn => {
  const locale = useLocaleStore((state) => state.locale);
  const setLocaleStore = useLocaleStore((state) => state.setLocale);
  const { t } = useTranslation();

  const setLocale = useCallback(
    async (next: Locale): Promise<void> => {
      await setLocaleStore(next);
    },
    [setLocaleStore],
  );

  const isRTL = useMemo<boolean>(() => locale === 'ar' || I18nManager.isRTL, [locale]);

  return { locale, setLocale, t, isRTL };
};
