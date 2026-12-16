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
  'IN_PROGRESS' | 'PENDING_APPROVAL' | 'SUCCESS' | 'FAILED';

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

export type MissionStatus =
  'PROPOSED' | 'PROPOSAL_REJECTED' | 'TODO' | 'VERIFICATION_REQUESTED' | 'REJECTED' | 'COMPLETED';

export type MissionActionType =
  | 'CREATED'
  | 'REGISTRATION_REQUESTED'
  | 'REGISTRATION_RESUBMITTED'
  | 'REGISTRATION_APPROVED'
  | 'REGISTRATION_REJECTED'
  | 'COMPLETION_REQUESTED'
  | 'COMPLETION_RETRIED'
  | 'COMPLETION_APPROVED'
  | 'COMPLETION_REJECTED';

export interface MissionUser {
  userId: number;
  nickname: string;
  familyRole: 'PARENT' | 'CHILD';
}

export interface MissionResponse {
  missionId: number;
  title: string;
  rewardPoint: number;
  status: MissionStatus;
  startDate: string;
  endDate: string;
}

export interface MissionDetailResponse {
  missionId: number;
  title: string;
  content: string | null;
  startDate: string;
  endDate: string;
  rewardPoint: number;
  status: MissionStatus;
  createdBy: MissionUser;
  assignedChild: MissionUser;
  completedAt: string | null;
  completionImageUrl: string | null;
  completionMessage: string | null;
  completionRequestedAt: string | null;
  rejectionReason: string | null;
}

export interface MissionSummaryResponse {
  total: number;
  completed: number;
  incomplete: number;
}

export interface MissionHistoryResponse {
  historyId: number;
  actionType: MissionActionType;
  actor: MissionUser;
  message: string | null;
  imageUrl: string | null;
  createdAt: string;
}

export interface MissionCreateRequest {
  title: string;
  content?: string;
  endDate: string;
  rewardPoint: number;
  assignedChildId: number;
}

export interface MissionDecisionRequest {
  approved: boolean;
  message?: string;
}

export interface MissionListParams {
  date: string;
  statuses?: MissionStatus[];
}

export interface MissionRequestsParams {
  date?: string;
  statuses?: MissionStatus[];
}

export type MissionApiErrorCode =
  | 'INVALID_REQUEST'
  | 'INVALID_SCHEDULE_TIME'
  | 'FAMILY_NOT_FOUND'
  | 'MISSION_NOT_FOUND'
  | 'MISSION_INVALID_STATUS'
  | 'RESOURCE_NOT_FOUND'
  | 'UNAUTHORIZED'
  | 'FORBIDDEN'
  | 'INTERNAL_SERVER_ERROR';

export interface MissionErrorResponse {
  code?: MissionApiErrorCode | string;
  message?: string;
  detail?: string;
  status?: number;
}
