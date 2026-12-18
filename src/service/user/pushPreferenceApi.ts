import { fetchApi } from '@/service/api';
import type { ApiEnvelope } from '@/service/auth/types';
import type { PushPreference } from '@/types/user/types';

export async function updatePushPreference(enabled: boolean) {
  const response = await fetchApi<ApiEnvelope<PushPreference>>('/api/v1/users/me/push-preference', {
    method: 'PUT',
    data: { enabled },
  });
  return response.data.data;
}
