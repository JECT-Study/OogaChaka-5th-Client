import type { MissionListParams, MissionRequestsParams } from '@/types/mission/types';

export const missionKeys = {
  all: ['missions'] as const,
  list: (params: MissionListParams) => ['missions', 'list', params] as const,
  summary: (date: string) => ['missions', 'summary', date] as const,
  detail: (missionId: number) => ['missions', 'detail', missionId] as const,
  histories: (missionId: number) => ['missions', 'histories', missionId] as const,
  registrationRequestsAll: ['missions', 'registration-requests'] as const,
  registrationRequests: (params: MissionRequestsParams = {}) =>
    ['missions', 'registration-requests', params] as const,
  completionRequestsAll: ['missions', 'completion-requests'] as const,
  completionRequests: (params: MissionRequestsParams = {}) =>
    ['missions', 'completion-requests', params] as const,
};
