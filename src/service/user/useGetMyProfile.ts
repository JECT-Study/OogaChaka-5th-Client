import { useQuery } from '@tanstack/react-query';
import { fetchApi, type ApiEnvelope } from '@/service/api';
import type { UserProfile } from '@/types/user/types';
import { userKeys } from './userKeys';

export function useGetMyProfile(enabled = true) {
  return useQuery({
    queryKey: userKeys.me,
    queryFn: async () => {
      const response = await fetchApi<ApiEnvelope<UserProfile>>('/api/v1/users/me', {
        method: 'GET',
      });
      return response.data.data;
    },
    enabled,
  });
}
