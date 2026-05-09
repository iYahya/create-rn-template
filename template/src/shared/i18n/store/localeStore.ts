import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { STORAGE_KEYS, storage } from '@shared/utils/storage';
import { logger } from '@shared/utils/logger';
import type { Locale } from '@shared/i18n/types/i18n.types';

type LocaleState = {
  locale: Locale;
  hydrated: boolean;
  setLocale: (locale: Locale) => Promise<void>;
  hydrate: () => Promise<void>;
};

const LOCALE_KEY = `${STORAGE_KEYS.USER}.locale`;

export const useLocaleStore = create<LocaleState>()(
  immer((set) => ({
    locale: 'en',
    hydrated: false,
    async setLocale(locale) {
      try {
        await storage.setItem(LOCALE_KEY, locale);
        set((state) => {
          state.locale = locale;
        });
      } catch (error) {
        logger.error('locale persistence failed', error);
      }
    },
    async hydrate() {
      try {
        const stored = await storage.getItem(LOCALE_KEY);
        const parsed: Locale = stored === 'ar' ? 'ar' : 'en';
        set((state) => {
          state.locale = parsed;
          state.hydrated = true;
        });
      } catch (error) {
        logger.error('locale hydrate failed', error);
        set((state) => {
          state.hydrated = true;
        });
      }
    },
  })),
);
