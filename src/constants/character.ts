import type { AccessoryKind, CharacterStage } from '@/types/child/character';

export const CHARACTER_STILL: Record<CharacterStage, string> = {
  1: '/images/character/character-01-still.png',
  2: '/images/character/character-02-still.png',
  3: '/images/character/character-03-still.png',
  4: '/images/character/character-04-still.png',
};

export const CHARACTER_IDLE: Record<CharacterStage, { src: string; durationMs: number }> = {
  1: { src: '/images/character/character-01.webp', durationMs: 2400 },
  2: { src: '/images/character/character-02.webp', durationMs: 3200 },
  3: { src: '/images/character/character-03.webp', durationMs: 3000 },
  4: { src: '/images/character/character-04.webp', durationMs: 2800 },
};

export const CHARACTER_EVOLUTION: Partial<Record<CharacterStage, { src: string; durationMs: number }>> =
  {
    1: { src: '/images/character/evolution-01-to-02.webp', durationMs: 3600 },
    2: { src: '/images/character/evolution-02-to-03.webp', durationMs: 3600 },
    3: { src: '/images/character/evolution-03-to-04.webp', durationMs: 3600 },
  };

export const ACCESSORY_IMAGE: Record<AccessoryKind, string> = {
  SANTA: '/images/accessories/santa-hat.png',
  KINDERGARTEN: '/images/accessories/kindergarten-hat.png',
  PARTY: '/images/accessories/party-hat.png',
  SUNGLASSES: '/images/accessories/sunglasses.png',
  FLOWER: '/images/accessories/flower-crown.png',
};

export const ACCESSORY_ON_CHARACTER: Record<AccessoryKind, { top: string; width: string; rotate: number }> =
  {
    SANTA: { top: '4%', width: '34%', rotate: -8 },
    KINDERGARTEN: { top: '6%', width: '38%', rotate: -6 },
    PARTY: { top: '-2%', width: '26%', rotate: -10 },
    SUNGLASSES: { top: '36%', width: '40%', rotate: 0 },
    FLOWER: { top: '12%', width: '46%', rotate: 0 },
  };

export const DEFAULT_ACCESSORY_PLACEMENT = { top: '4%', width: '34%', rotate: 0 };

export const CHARACTER_STAGE_BY_GROWTH: Record<string, CharacterStage> = {
  EGG: 1,
  BABY: 2,
  JUNIOR: 3,
  ADULT: 4,
};

export const CHARACTER_STAGE_NAMES: Record<CharacterStage, string> = {
  1: '알 보리꼬리',
  2: '아가 보리꼬리',
  3: '주니어 보리꼬리',
  4: '어른 보리꼬리',
};

export const ACCESSORY_KIND_BY_NAME: Record<string, AccessoryKind> = {
  산타모자: 'SANTA',
  유치원모자: 'KINDERGARTEN',
  파티모자: 'PARTY',
  고깔모자: 'PARTY',
  선글라스: 'SUNGLASSES',
  꽃왕관: 'FLOWER',
  화관: 'FLOWER',
};

export const AVERAGE_XP_PER_MISSION = 10;

export const CHARACTER_SEEN_STAGE_KEY = 'oogachaka:character-seen-stage';

export const GACHA_LOTTIE_PATH = '/lottie/gacha-draw.json';

export const CHARACTER_MESSAGES = {
  title: '캐릭터',
  tapAriaLabel: '캐릭터 움직이기',
  gachaEntry: '오늘의 가챠 뽑기',
  wardrobeTitle: '나의 옷장',
  wardrobeEmptyTitle: '아직 모은 소품이 없어요!',
  wardrobeEmptyDescription: '가챠를 뽑아 나만의 옷장을 채워 보아요.',
  equipAriaLabel: (name: string, equipped: boolean) =>
    equipped ? `${name} 벗기` : `${name} 입히기`,
  evolved: (nickname: string, stageName: string) => `${nickname}가 <${stageName}>로\n진화했다고라....!`,
  closeNotice: '닫기',
  loadFailed: '캐릭터 정보를 불러오지 못했어요.',
  retry: '다시 시도',
  equipFailed: '소품을 바꾸지 못했어요. 다시 시도해 주세요.',
} as const;

export const GACHA_MESSAGES = {
  title: '행운의 ⭐ 가챠',
  subtitle: '두근두근, 어떤 선물이 기다릴까요?',
  draw: '가챠 돌리기',
  alreadyDrawn: '오늘은 이미 뽑았어요',
  machineAriaLabel: '가챠 기계',
  resultTitle: (name: string) => `${name}를 얻었어요!`,
  tryOn: '바로 입혀보기',
  close: '닫기',
  drawFailed: '가챠를 돌리지 못했어요. 잠시 후 다시 시도해 주세요.',
} as const;
