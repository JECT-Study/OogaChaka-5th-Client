import { useQuery } from '@tanstack/react-query';
import { fetchApi } from '@/service/api';
import type { ChildHome, ChildMissionFilter } from '@/types/child/types';

export const childKeys = {
  all: ['child'] as const,
  home: (filter: ChildMissionFilter) => [...childKeys.all, 'home', filter] as const,
  character: () => [...childKeys.all, 'character'] as const,
};

export function useGetChildHome(filter: ChildMissionFilter) {
  return useQuery({
    queryKey: childKeys.home(filter),
    queryFn: async () => {
      const response = await fetchApi<{ data: ChildHome }>('/api/v1/children/me/home', {
        params: { filter },
      });
      return response.data.data;
    },
    placeholderData: (previous) => previous,
  });
}
