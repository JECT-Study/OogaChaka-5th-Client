import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
  getNotificationPermission,
  requestNotificationPermission,
} from '@/lib/notificationPermission';

const QUERY_KEY = ['device', 'notification-permission'] as const;

/** 기기 알림 권한. 설정 앱에서 바꾸고 돌아오면 다시 확인한다. */
export function useNotificationPermission() {
  const queryClient = useQueryClient();
  const { data: status } = useQuery({
    queryKey: QUERY_KEY,
    queryFn: getNotificationPermission,
    networkMode: 'always',
    refetchOnWindowFocus: 'always',
  });

  async function request() {
    const next = await requestNotificationPermission();
    queryClient.setQueryData(QUERY_KEY, next);
    return next;
  }

  return { status, request };
}
