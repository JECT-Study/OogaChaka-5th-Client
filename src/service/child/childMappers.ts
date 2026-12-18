import dayjs from 'dayjs';
import {
  ACCESSORY_KIND_BY_NAME,
  AVERAGE_XP_PER_MISSION,
  FIRST_STAGE_TARGET_XP,
  CHARACTER_STAGE_BY_GROWTH,
  CHARACTER_STAGE_NAMES,
} from '@/constants/character';
import type {
  Accessory,
  CharacterDetailResponse,
  CharacterItemResponse,
  CharacterStage,
  ChildCharacter,
  InventoryItemResponse,
} from '@/types/child/character';
import type { ChildMissionDetail, ChildTodayMissionItem } from '@/types/child/mission';
import type { ChildGrowth, ChildHomeMission, ChildMissionStatus } from '@/types/child/types';
import type {
  MissionDetailResponse,
  MissionResponse,
  MissionStatus,
} from '@/types/mission/types';

export const ACTIVE_MISSION_STATUSES: MissionStatus[] = ['TODO', 'REJECTED', 'VERIFICATION_REQUESTED'];
export const VISIBLE_MISSION_STATUSES: MissionStatus[] = [...ACTIVE_MISSION_STATUSES, 'COMPLETED'];

export function today() {
  return dayjs().format('YYYY-MM-DD');
}

function isExpired(endDate: string) {
  return dayjs(endDate).isBefore(dayjs(), 'day');
}

export function toChildStatus(status: MissionStatus, endDate: string): ChildMissionStatus {
  switch (status) {
    case 'COMPLETED':
      return 'SUCCESS';
    case 'VERIFICATION_REQUESTED':
      return 'PENDING_APPROVAL';
    case 'REJECTED':
      return isExpired(endDate) ? 'FAILED' : 'RETRY';
    default:
      return isExpired(endDate) ? 'FAILED' : 'IN_PROGRESS';
  }
}

export function toHomeMission(mission: MissionResponse): ChildHomeMission {
  return {
    missionId: mission.missionId,
    title: mission.title,
    description: '',
    status: toChildStatus(mission.status, mission.endDate),
    dueDate: mission.endDate,
    thumbnailUrl: null,
  };
}

export function toTodayItem(mission: MissionResponse): ChildTodayMissionItem {
  return { missionId: mission.missionId, title: mission.title, points: mission.rewardPoint };
}

export function toMissionDetail(mission: MissionDetailResponse): ChildMissionDetail {
  const status = toChildStatus(mission.status, mission.endDate);
  return {
    missionId: mission.missionId,
    chatRoomId: mission.missionId,
    title: mission.title,
    description: mission.content ?? '',
    points: mission.rewardPoint,
    dueDate: mission.endDate,
    status,
    verification: mission.completionImageUrl
      ? {
          photoUrl: mission.completionImageUrl,
          verifiedAt: mission.completionRequestedAt ?? '',
          message: mission.completionMessage ?? '',
        }
      : null,
    retryReason: status === 'RETRY' ? mission.rejectionReason : null,
    canVerify: mission.status === 'TODO' || mission.status === 'REJECTED',
    requested: mission.status === 'PROPOSED' || mission.status === 'PROPOSAL_REJECTED',
  };
}

function toStage(growthStage: string): CharacterStage {
  return CHARACTER_STAGE_BY_GROWTH[growthStage.toUpperCase()] ?? 1;
}

function toAccessoryKind(name: string) {
  return ACCESSORY_KIND_BY_NAME[name.replace(/\s/g, '')] ?? null;
}

export function toAccessory(item: InventoryItemResponse): Accessory {
  return {
    accessoryId: item.inventoryId,
    itemId: item.itemId,
    kind: toAccessoryKind(item.name),
    name: item.name,
    description: item.description ?? '',
    imageUrl: item.imageUrl,
    equipSlot: item.equipSlot,
  };
}

export function toGachaAccessory(item: CharacterItemResponse): Accessory {
  return {
    accessoryId: item.itemId,
    itemId: item.itemId,
    kind: toAccessoryKind(item.name),
    name: item.name,
    description: item.description ?? '',
    imageUrl: item.imageUrl,
    equipSlot: item.equipSlot,
  };
}

export function toChildCharacter(
  character: CharacterDetailResponse,
  inventory: InventoryItemResponse[],
): ChildCharacter {
  const stage = toStage(character.growthStage);
  const { stageStartExp, nextStageExp, isMaxStage } = character.growth;
  const targetXp = Math.max(nextStageExp - stageStartExp, 0);
  const currentXp = isMaxStage ? targetXp : Math.max(character.exp - stageStartExp, 0);
  const next = isMaxStage || stage === 4 ? null : ((stage + 1) as CharacterStage);

  return {
    nickname: character.name,
    stage,
    stageName: CHARACTER_STAGE_NAMES[stage],
    nextStageName: next ? CHARACTER_STAGE_NAMES[next] : null,
    currentXp,
    targetXp,
    nextLevel: next ?? stage,
    remainingMissions: next
      ? Math.max(1, Math.ceil(Math.max(nextStageExp - character.exp, 0) / AVERAGE_XP_PER_MISSION))
      : null,
    equippedAccessoryId: character.equipment[0]?.inventoryId ?? null,
    accessories: inventory.map(toAccessory),
    canDrawGacha: true,
  };
}

export function toGrowth(character: ChildCharacter): ChildGrowth {
  const equipped = character.accessories.find(
    (item) => item.accessoryId === character.equippedAccessoryId,
  );
  return {
    nickname: character.nickname,
    stage: character.stage,
    stageName: character.stageName,
    equippedAccessory: equipped ? { kind: equipped.kind, imageUrl: equipped.imageUrl } : null,
    currentXp: character.currentXp,
    targetXp: character.targetXp,
    nextLevel: character.nextLevel,
    remainingMissions: character.remainingMissions,
  };
}

export function defaultChildCharacter(nickname?: string | null): ChildCharacter {
  return {
    nickname: nickname?.trim() || CHARACTER_STAGE_NAMES[1],
    stage: 1,
    stageName: CHARACTER_STAGE_NAMES[1],
    nextStageName: CHARACTER_STAGE_NAMES[2],
    currentXp: 0,
    targetXp: FIRST_STAGE_TARGET_XP,
    nextLevel: 2,
    remainingMissions: Math.ceil(FIRST_STAGE_TARGET_XP / AVERAGE_XP_PER_MISSION),
    equippedAccessoryId: null,
    accessories: [],
    canDrawGacha: true,
  };
}
