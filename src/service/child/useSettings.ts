import { useQuery } from '@tanstack/react-query';
import { fetchApi } from '@/service/api';
import type { ChildSettings } from '@/types/child/mission';
import { childKeys } from './useGetChildHome';

export function useGetChildSettings() {
  return useQuery({
    queryKey: [...childKeys.all, 'settings'] as const,
    queryFn: async () =>
      (await fetchApi<{ data: ChildSettings }>('/api/v1/children/me/settings')).data.data,
  });
}
