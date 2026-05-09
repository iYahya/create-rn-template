import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { STORAGE_KEYS, storage } from '@shared/utils/storage';
import { logger } from '@shared/utils/logger';

export type ThemeMode = 'light' | 'dark';
type ThemeOverride = ThemeMode | null;

type ThemeState = {
  themeOverride: ThemeOverride;
  systemTheme: ThemeMode;
  hydrated: boolean;
  setThemeOverride: (value: ThemeOverride) => Promise<void>;
  setSystemTheme: (value: ThemeMode) => void;
  hydrate: () => Promise<void>;
};

const THEME_OVERRIDE_KEY = `${STORAGE_KEYS.USER}.themeOverride`;

export const useThemeStore = create<ThemeState>()(
  immer((set) => ({
    themeOverride: null,
    systemTheme: 'light',
    hydrated: false,
    async setThemeOverride(value) {
      try {
        if (value === null) {
          await storage.deleteItem(THEME_OVERRIDE_KEY);
        } else {
          await storage.setItem(THEME_OVERRIDE_KEY, value);
        }
        set((state) => {
          state.themeOverride = value;
        });
      } catch (error) {
        logger.error('theme override persistence failed', error);
      }
    },
    setSystemTheme(value) {
      set((state) => {
        state.systemTheme = value;
      });
    },
    async hydrate() {
      try {
        const stored = await storage.getItem(THEME_OVERRIDE_KEY);
        const parsed: ThemeOverride = stored === 'light' || stored === 'dark' ? stored : null;
        set((state) => {
          state.themeOverride = parsed;
          state.hydrated = true;
        });
      } catch (error) {
        logger.error('theme hydrate failed', error);
        set((state) => {
          state.hydrated = true;
        });
      }
    },
  })),
);
