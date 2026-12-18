import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { fetchApi } from '@/service/api';
import type { ApiEnvelope } from '@/service/auth/types';
import { GACHA_LOCAL_POOL } from '@/constants/character';
import type {
  Accessory,
  CharacterDetailResponse,
  CharacterItemResponse,
  EquipSlot,
  GachaResult,
  InventoryPage,
} from '@/types/child/character';
import { useSessionStore } from '@/store/sessionStore';
import { defaultChildCharacter, toChildCharacter, toGachaAccessory } from './childMappers';
import { childKeys } from './childKeys';

const CHARACTER = '/api/v1/characters/me';
const INVENTORY_SIZE = 100;
const DEFAULT_CHARACTER_NAME = '보리꼬리';

function isCharacterNotFound(error: unknown) {
  return (
    axios.isAxiosError(error) &&
    error.response?.status === 404 &&
    (error.response.data as { code?: string } | undefined)?.code === 'CHARACTER_NOT_FOUND'
  );
}

async function createCharacter() {
  const profile = await fetchApi<ApiEnvelope<{ nickname: string }>>('/api/v1/users/me');
  const name = profile.data.data.nickname.trim().slice(0, 30) || DEFAULT_CHARACTER_NAME;
  try {
    await fetchApi('/api/v1/characters', { method: 'POST', data: { name } });
  } catch (error) {
    if (!(axios.isAxiosError(error) && error.response?.status === 409)) throw error;
  }
}

async function fetchCharacterDetail() {
  try {
    return (await fetchApi<ApiEnvelope<CharacterDetailResponse>>(CHARACTER)).data.data;
  } catch (error) {
    if (!isCharacterNotFound(error)) throw error;
    await createCharacter();
    return (await fetchApi<ApiEnvelope<CharacterDetailResponse>>(CHARACTER)).data.data;
  }
}

async function fetchInventory() {
  try {
    const inventory = await fetchApi<ApiEnvelope<InventoryPage>>(`${CHARACTER}/inventory`, {
      params: { page: 0, size: INVENTORY_SIZE },
    });
    return inventory.data.data.items;
  } catch {
    return [];
  }
}

export async function fetchChildCharacter() {
  try {
    const character = await fetchCharacterDetail();
    return toChildCharacter(character, await fetchInventory());
  } catch {
    return defaultChildCharacter(useSessionStore.getState().nickname);
  }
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

async function fetchGachaPool() {
  try {
    const response = await fetchApi<ApiEnvelope<{ items: CharacterItemResponse[] }>>(
      '/api/v1/character-items',
      { params: { page: 0, size: INVENTORY_SIZE } },
    );
    return response.data.data.items.filter((item) => item.isActive !== false).map(toGachaAccessory);
  } catch {
    return [];
  }
}

function localGachaPool(): Accessory[] {
  return GACHA_LOCAL_POOL.map((item, index) => ({
    accessoryId: -(index + 1),
    kind: item.kind,
    name: item.name,
    description: '',
    imageUrl: null,
    equipSlot: item.equipSlot,
  }));
}

export function useDrawGacha() {
  return useMutation({
    mutationFn: async (): Promise<GachaResult> => {
      const remote = await fetchGachaPool();
      const pool = remote.length > 0 ? remote : localGachaPool();
      return { accessory: pool[Math.floor(Math.random() * pool.length)] };
    },
  });
}
