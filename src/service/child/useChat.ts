import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { fetchApi } from '@/service/api';
import { toMultipart } from '@/service/multipart';
import type { ChildChatRoomDetail, ChildChatRoomList, ChildChatTab } from '@/types/child/mission';
import { childKeys } from './useGetChildHome';

const BASE = '/api/v1/children/me/chat-rooms';

export function useGetChatRooms(tab: ChildChatTab, sort: string) {
  return useQuery({
    queryKey: [...childKeys.all, 'chat-rooms', tab, sort] as const,
    queryFn: async () =>
      (await fetchApi<{ data: ChildChatRoomList }>(BASE, { params: { tab, sort } })).data.data,
    placeholderData: (previous) => previous,
  });
}

export function useGetChatRoom(chatRoomId: number | null) {
  return useQuery({
    queryKey: [...childKeys.all, 'chat-room', chatRoomId] as const,
    enabled: chatRoomId !== null,
    queryFn: async () =>
      (await fetchApi<{ data: ChildChatRoomDetail }>(`${BASE}/${chatRoomId}`)).data.data,
  });
}

export function useSendChatMessage(chatRoomId: number | null) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: { text?: string; image?: File }) => {
      const data = payload.image
        ? toMultipart({ type: 'PHOTO' }, payload.image)
        : { type: 'TEXT', text: payload.text?.trim() ?? '' };
      await fetchApi(`${BASE}/${chatRoomId}/messages`, { method: 'POST', data });
    },
    onSuccess: () =>
      void queryClient.invalidateQueries({ queryKey: [...childKeys.all, 'chat-room', chatRoomId] }),
  });
}
