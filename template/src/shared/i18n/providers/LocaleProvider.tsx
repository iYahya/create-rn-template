import React, { createContext, useContext, useEffect, type PropsWithChildren } from 'react';
import { Alert, I18nManager } from 'react-native';
import { initI18n } from '@shared/i18n/config/i18n.config';
import { useLocaleStore } from '@shared/i18n/store/localeStore';

type LocaleProviderContextValue = {
  hydrated: boolean;
};

const LocaleProviderContext = createContext<LocaleProviderContextValue | null>(null);

export const LocaleProvider = ({ children }: PropsWithChildren): React.JSX.Element => {
  const locale = useLocaleStore((state) => state.locale);
  const hydrated = useLocaleStore((state) => state.hydrated);
  const hydrate = useLocaleStore((state) => state.hydrate);

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  useEffect(() => {
    void initI18n(locale);
  }, [locale]);

  useEffect(() => {
    const shouldBeRTL = locale === 'ar';
    if (I18nManager.isRTL !== shouldBeRTL) {
      I18nManager.forceRTL(shouldBeRTL);
      Alert.alert(
        'Layout direction changed',
        'Restart the app to apply the new language direction.',
      );
    }
  }, [locale]);

  return <LocaleProviderContext.Provider value={{ hydrated }}>{children}</LocaleProviderContext.Provider>;
};

export const useLocaleProviderState = (): LocaleProviderContextValue => {
  return useContext(LocaleProviderContext) ?? { hydrated: true };
};
