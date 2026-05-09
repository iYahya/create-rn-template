import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';

type ExampleState = {
  lastOpenedItemId: string | null;
  setLastOpenedItemId: (id: string | null) => void;
};

/**
 * Minimal Zustand example — extend or remove when you add real state.
 */
export const useExampleStore = create<ExampleState>()(
  immer((set) => ({
    lastOpenedItemId: null,
    setLastOpenedItemId: (id) =>
      set((state) => {
        state.lastOpenedItemId = id;
      }),
  })),
);
