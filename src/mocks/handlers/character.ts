import { http, HttpResponse } from 'msw';
import type {
  Accessory,
  AccessoryKind,
  CharacterStage,
  ChildCharacter,
} from '@/types/child/character';
import type { ChildGrowth } from '@/types/child/types';
import { hasBearerToken, problemResponse, readJsonBody } from '../utils';

const STAGE_NAMES: Record<CharacterStage, string> = {
  1: '알 보리꼬리',
  2: '아가 보리꼬리',
  3: '주니어 보리꼬리',
  4: '어른 보리꼬리',
};

const STAGE_TARGET_XP: Record<CharacterStage, number> = { 1: 100, 2: 200, 3: 300, 4: 400 };

const CATALOG: Accessory[] = [
  { accessoryId: 1, kind: 'SANTA', name: '산타모자', description: '포근한 겨울 느낌을 더해 주는 빨간 모자예요.' },
  { accessoryId: 2, kind: 'KINDERGARTEN', name: '유치원 모자', description: '노란색 동그란 모자로 귀여움이 두 배가 돼요.' },
  { accessoryId: 3, kind: 'PARTY', name: '파티 모자', description: '알록달록 땡땡이 무늬로 기분이 좋아지는 모자예요.' },
  { accessoryId: 4, kind: 'SUNGLASSES', name: '선글라스', description: '햇빛이 쨍쨍한 날 멋을 내기 좋아요.' },
  { accessoryId: 5, kind: 'FLOWER', name: '꽃 왕관', description: '봄꽃으로 엮은 향기로운 왕관이에요.' },
];

const state = {
  nickname: '해이니',
  stage: 2 as CharacterStage,
  currentXp: 200,
  ownedIds: [2, 3] as number[],
  equippedAccessoryId: null as number | null,
  drawnToday: false,
};

function kindOf(accessoryId: number | null): AccessoryKind | null {
  return CATALOG.find((item) => item.accessoryId === accessoryId)?.kind ?? null;
}

function remainingMissions() {
  const left = STAGE_TARGET_XP[state.stage] - state.currentXp;
  return Math.max(0, Math.ceil(left / 10));
}

export function mockChildGrowth(): ChildGrowth {
  return {
    nickname: state.nickname,
    stage: state.stage,
    stageName: STAGE_NAMES[state.stage],
    equippedAccessory: kindOf(state.equippedAccessoryId),
    currentXp: state.currentXp,
    targetXp: STAGE_TARGET_XP[state.stage],
    nextLevel: state.stage + 1,
    remainingMissions: remainingMissions(),
  };
}

function toCharacter(): ChildCharacter {
  const next = state.stage < 4 ? ((state.stage + 1) as CharacterStage) : null;
  return {
    nickname: state.nickname,
    stage: state.stage,
    stageName: STAGE_NAMES[state.stage],
    nextStageName: next ? STAGE_NAMES[next] : null,
    currentXp: state.currentXp,
    targetXp: STAGE_TARGET_XP[state.stage],
    nextLevel: state.stage + 1,
    remainingMissions: remainingMissions(),
    equippedAccessoryId: state.equippedAccessoryId,
    accessories: CATALOG.filter((item) => state.ownedIds.includes(item.accessoryId)),
    canDrawGacha: !state.drawnToday,
  };
}

function unauthorized(pathname: string) {
  return problemResponse(pathname, 401, 'UNAUTHORIZED', 'Unauthorized', '액세스 토큰이 없음');
}

const BASE = '*/api/v1/children/me/character';

export const characterHandlers = [
  http.get(BASE, ({ request }) => {
    if (!hasBearerToken(request)) return unauthorized(new URL(request.url).pathname);
    return HttpResponse.json({ data: toCharacter() });
  }),

  http.put(`${BASE}/accessory`, async ({ request }) => {
    const { pathname } = new URL(request.url);
    if (!hasBearerToken(request)) return unauthorized(pathname);
    const body = await readJsonBody<{ accessoryId: number | null }>(request);
    const accessoryId = body?.accessoryId ?? null;
    if (accessoryId !== null && !state.ownedIds.includes(accessoryId)) {
      return problemResponse(pathname, 404, 'ACCESSORY_NOT_OWNED', 'Not Found', '보유하지 않은 소품');
    }
    state.equippedAccessoryId = accessoryId;
    return new HttpResponse(null, { status: 204 });
  }),

  http.post(`${BASE}/evolve`, ({ request }) => {
    const { pathname } = new URL(request.url);
    if (!hasBearerToken(request)) return unauthorized(pathname);
    if (state.stage >= 4 || state.currentXp < STAGE_TARGET_XP[state.stage]) {
      return problemResponse(pathname, 409, 'CHARACTER_NOT_EVOLVABLE', 'Conflict', '진화 조건 미충족');
    }
    state.stage = (state.stage + 1) as CharacterStage;
    state.currentXp = 0;
    return new HttpResponse(null, { status: 204 });
  }),

  http.post(`${BASE}/gacha`, ({ request }) => {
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
