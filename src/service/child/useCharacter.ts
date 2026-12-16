import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { fetchApi } from '@/service/api';
import type { ChildCharacter, GachaResult } from '@/types/child/character';
import { childKeys } from './useGetChildHome';

const BASE = '/api/v1/children/me/character';

export function useGetCharacter() {
  return useQuery({
    queryKey: childKeys.character(),
    queryFn: async () => (await fetchApi<{ data: ChildCharacter }>(BASE)).data.data,
  });
}

function useCharacterMutation<TVariables, TResult>(
  request: (variables: TVariables) => Promise<TResult>,
) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: request,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: childKeys.all });
    },
  });
}

export function useEquipAccessory() {
  return useCharacterMutation(async (accessoryId: number | null) => {
    await fetchApi(`${BASE}/accessory`, { method: 'PUT', data: { accessoryId } });
  });
}

export function useEvolveCharacter() {
  return useCharacterMutation(async () => {
    await fetchApi(`${BASE}/evolve`, { method: 'POST' });
  });
}

export function useDrawGacha() {
  return useCharacterMutation(
    async () =>
      (await fetchApi<{ data: GachaResult }>(`${BASE}/gacha`, { method: 'POST' })).data.data,
  );
}
