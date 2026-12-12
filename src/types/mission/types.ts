export type MissionRequestStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export type MissionRequestStatusFilter = MissionRequestStatus | 'ALL';

export interface MissionRequestItem {
  requestId: number;
  title: string;
  description?: string;
  points: number;
  requestedAt: string;
  status: MissionRequestStatus;
}

export type MissionVerificationStatus = 'PENDING' | 'RETRY' | 'APPROVED';

export type MissionVerificationStatusFilter = 'ENDED' | MissionVerificationStatus | 'ALL';

export interface MissionVerificationItem {
  verificationId: number;
  title: string;
  description: string;
  submittedAt: string;
  thumbnailUrl?: string | null;
  status: MissionVerificationStatus;
}

export type MissionChatChipFilter = 'IN_PROGRESS' | 'REQUEST' | 'ENDED';

export type MissionChatSortOrder = 'REGISTERED' | 'LATEST';

export interface MissionChatRoomItem {
  chatRoomId: number;
  missionId: number;
  title: string;
  lastMessage: string;
  updatedAt: string;
  thumbnailUrl?: string | null;
  status: MissionVerificationStatus;
  category: MissionChatChipFilter;
  unreadCount: number;
}

export interface MissionProposalDetail {
  requestId: number;
  title: string;
  points: number;
  dDayLabel: string;
  description: string;
  caption: string;
  childName: string;
  childMessage: string;
}

export type ProposalFeedbackAction = 'REQUEST_REVISION' | 'REJECT';

export type ParentHomeMissionStatus = 'ACTIVE' | 'ENDED';

export type ParentHomeMissionProgressStatus =
  | 'IN_PROGRESS'
  | 'PENDING_APPROVAL'
  | 'SUCCESS'
  | 'FAILED';

export type ParentHomeMissionFilter = 'ALL' | ParentHomeMissionStatus;

export interface ParentHomeMissionItem {
  missionId: number;
  badge: string;
  title: string;
  description: string;
  caption: string;
  status: ParentHomeMissionStatus;
  progressStatus: ParentHomeMissionProgressStatus;
}

export interface ChildGrowthSummary {
  childName: string;
  characterStage: string;
  characterImageUrl: string;
  currentXp: number;
  targetXp: number;
  nextLevelHint: string;
}

export interface TodayMissionStats {
  totalCount: number;
  completedCount: number;
  incompleteCount: number;
}
