import { useQuery } from '@tanstack/react-query';
import { fetchExampleItems } from '@features/example/api/exampleApi';
import { queryKeys } from '@shared/constants/queryKeys';

export function useExampleItems() {
  return useQuery({
    queryKey: queryKeys.example.list(),
    queryFn: fetchExampleItems,
  });
}
