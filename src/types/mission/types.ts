export type MissionRequestStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export type MissionRequestStatusFilter = MissionRequestStatus | 'ALL';

export interface MissionRequestItem {
  requestId: number;
  title: string;
  points: number;
  requestedAt: string;
  status: MissionRequestStatus;
}
