import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { fetchApi } from '@/service/api';
import type { ApiEnvelope } from '@/service/auth/types';
import type {
  CharacterDetailResponse,
  EquipSlot,
  GachaResult,
  InventoryPage,
} from '@/types/child/character';
import { toChildCharacter } from './childMappers';
import { childKeys } from './childKeys';

const CHARACTER = '/api/v1/characters/me';
const INVENTORY_SIZE = 100;

export async function fetchChildCharacter() {
  const [character, inventory] = await Promise.all([
    fetchApi<ApiEnvelope<CharacterDetailResponse>>(CHARACTER),
    fetchApi<ApiEnvelope<InventoryPage>>(`${CHARACTER}/inventory`, {
      params: { page: 0, size: INVENTORY_SIZE },
    }),
  ]);
  return toChildCharacter(character.data.data, inventory.data.data.items);
}

export function useGetCharacter() {
  return useQuery({
    queryKey: childKeys.character(),
    queryFn: fetchChildCharacter,
  });
}

function useInvalidateChild() {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: childKeys.all });
}

export function useEquipAccessory() {
  const invalidate = useInvalidateChild();
  return useMutation({
    mutationFn: async ({ slot, inventoryId }: { slot: EquipSlot | string; inventoryId: number | null }) => {
      await fetchApi(`${CHARACTER}/equipment/${slot}`, {
        method: 'PUT',
        data: { inventoryId },
      });
    },
    onSuccess: () => void invalidate(),
  });
}

export function useDrawGacha() {
  const invalidate = useInvalidateChild();
  return useMutation({
    mutationFn: async () =>
      (
        await fetchApi<{ data: GachaResult }>('/api/v1/children/me/character/gacha', {
          method: 'POST',
        })
      ).data.data,
    onSuccess: () => void invalidate(),
  });
}
