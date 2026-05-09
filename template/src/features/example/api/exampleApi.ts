import type { ExampleItem } from '@features/example/types';

/**
 * Placeholder API module. Wire to your backend or swap the implementation.
 */
export async function fetchExampleItems(): Promise<ExampleItem[]> {
  return [
    { id: '1', title: 'Example item A' },
    { id: '2', title: 'Example item B' },
  ];
}
