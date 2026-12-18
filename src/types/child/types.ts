import type { CharacterStage, EquippedAccessory } from './character';

export type ChildMissionFilter = 'ACTIVE' | 'ALL' | 'ENDED';

export type ChildMissionStatus = 'IN_PROGRESS' | 'RETRY' | 'PENDING_APPROVAL' | 'SUCCESS' | 'FAILED';

export interface ChildHomeMission {
  missionId: number;
  title: string;
  description: string;
  status: ChildMissionStatus;
  dueDate: string;
  thumbnailUrl: string | null;
}


export interface ChildGrowth {
  nickname: string;
  stage: CharacterStage;
  stageName: string;
  equippedAccessory: EquippedAccessory | null;
  currentXp: number;
  targetXp: number;
  nextLevel: number;
  remainingMissions: number | null;
}

export interface ChildTodaySummary {
  totalCount: number;
  inProgressCount: number;
  retryCount: number;
  pendingApprovalCount: number;
}

export interface ChildHome {
  growth: ChildGrowth;
  today: ChildTodaySummary;
  missions: ChildHomeMission[];
}
