import { http, HttpResponse } from 'msw';
import type { Accessory, CharacterDetailResponse, InventoryItemResponse } from '@/types/child/character';
import { hasBearerToken, problemResponse, readJsonBody } from '../utils';

const GROWTH_STAGES = ['EGG', 'BABY', 'JUNIOR', 'ADULT'] as const;
const STAGE_START_EXP = [0, 60, 260, 600, 600];

const CATALOG: Accessory[] = [
  { accessoryId: 1, kind: 'SANTA', name: '산타모자', description: '포근한 겨울 느낌을 더해 주는 빨간 모자예요.', imageUrl: null, equipSlot: 'HEAD' },
  { accessoryId: 2, kind: 'KINDERGARTEN', name: '유치원 모자', description: '노란색 동그란 모자로 귀여움이 두 배가 돼요.', imageUrl: null, equipSlot: 'HEAD' },
  { accessoryId: 3, kind: 'PARTY', name: '파티 모자', description: '알록달록 땡땡이 무늬로 기분이 좋아지는 모자예요.', imageUrl: null, equipSlot: 'HEAD' },
  { accessoryId: 4, kind: 'SUNGLASSES', name: '선글라스', description: '햇빛이 쨍쨍한 날 멋을 내기 좋아요.', imageUrl: null, equipSlot: 'ACCESSORY' },
  { accessoryId: 5, kind: 'FLOWER', name: '꽃 왕관', description: '봄꽃으로 엮은 향기로운 왕관이에요.', imageUrl: null, equipSlot: 'HEAD' },
];

const state = {
  name: '해이니',
  exp: 230,
  ownedIds: [2, 3] as number[],
  equipped: {} as Record<string, number>,
  drawnToday: false,
};

function stageIndex() {
  const index = STAGE_START_EXP.slice(0, GROWTH_STAGES.length).filter((start) => state.exp >= start).length - 1;
  return Math.min(Math.max(index, 0), GROWTH_STAGES.length - 1);
}

function inventory(): InventoryItemResponse[] {
  return CATALOG.filter((item) => state.ownedIds.includes(item.accessoryId)).map((item) => ({
    inventoryId: item.accessoryId,
    itemId: item.accessoryId,
    name: item.name,
    description: item.description,
    imageUrl: null,
    price: 100,
    equipSlot: item.equipSlot,
    isActive: true,
    isEquipped: Object.values(state.equipped).includes(item.accessoryId),
    acquiredAt: new Date().toISOString(),
  }));
}

function character(): CharacterDetailResponse {
  const index = stageIndex();
  const isMaxStage = index === GROWTH_STAGES.length - 1;
  const start = STAGE_START_EXP[index];
  const next = STAGE_START_EXP[index + 1];
  return {
    characterId: 1,
    name: state.name,
    growthStage: GROWTH_STAGES[index],
    exp: state.exp,
    hatchedAt: null,
    createdAt: new Date().toISOString(),
    growth: {
      stageStartExp: start,
      nextStageExp: next,
      progressPercent: isMaxStage ? 100 : Math.round(((state.exp - start) / (next - start)) * 100),
      isMaxStage,
    },
    equipment: Object.entries(state.equipped).map(([equipSlot, inventoryId]) => {
      const item = CATALOG.find((entry) => entry.accessoryId === inventoryId)!;
      return { equipSlot, inventoryId, itemId: inventoryId, name: item.name, imageUrl: null };
    }),
  };
}

const unauthorized = (pathname: string) =>
  problemResponse(pathname, 401, 'UNAUTHORIZED', 'Unauthorized', '액세스 토큰이 없음');

const ok = <T,>(data: T) => HttpResponse.json({ code: 'OK', message: 'OK', data });

export const characterApiHandlers = [
  http.get('*/api/v1/characters/me', ({ request }) => {
    if (!hasBearerToken(request)) return unauthorized(new URL(request.url).pathname);
    return ok(character());
  }),

  http.get('*/api/v1/characters/me/inventory', ({ request }) => {
    if (!hasBearerToken(request)) return unauthorized(new URL(request.url).pathname);
    const items = inventory();
    return ok({ items, page: 0, size: items.length, totalElements: items.length });
  }),

  http.put('*/api/v1/characters/me/equipment/:equipSlot', async ({ request, params }) => {
    const { pathname } = new URL(request.url);
    if (!hasBearerToken(request)) return unauthorized(pathname);
    const slot = String(params.equipSlot);
    const body = await readJsonBody<{ inventoryId: number | null }>(request);
    const inventoryId = body?.inventoryId ?? null;
    if (inventoryId === null) {
      delete state.equipped[slot];
      return new HttpResponse(null, { status: 204 });
    }
    if (!state.ownedIds.includes(inventoryId)) {
      return problemResponse(pathname, 403, 'FORBIDDEN', 'Forbidden', '보유하지 않은 소품');
    }
    state.equipped = { [slot]: inventoryId };
    const item = CATALOG.find((entry) => entry.accessoryId === inventoryId)!;
    return ok({ equipSlot: slot, inventoryId, itemId: inventoryId, name: item.name, imageUrl: null });
  }),
];

export const gachaHandlers = [
  http.post('*/api/v1/children/me/character/gacha', ({ request }) => {
    const { pathname } = new URL(request.url);
    if (!hasBearerToken(request)) return unauthorized(pathname);
    if (state.drawnToday) {
      return problemResponse(pathname, 409, 'GACHA_ALREADY_DRAWN', 'Conflict', '오늘 이미 뽑음');
    }
    const candidates = CATALOG.filter((item) => !state.ownedIds.includes(item.accessoryId));
    const pool = candidates.length > 0 ? candidates : CATALOG;
    const accessory = pool[Math.floor(Math.random() * pool.length)];
    if (!state.ownedIds.includes(accessory.accessoryId)) state.ownedIds.push(accessory.accessoryId);
    state.drawnToday = true;
    return HttpResponse.json({ data: { accessory } });
  }),
];
