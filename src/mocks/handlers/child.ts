import { http, HttpResponse } from 'msw';
import type { ChildMissionFilter, ChildTodaySummary } from '@/types/child/types';
import { daysFromToday, missions, toHomeMission } from '../childData';
import { hasBearerToken, problemResponse } from '../utils';
import { mockChildGrowth } from './character';

const FILTERS: readonly ChildMissionFilter[] = ['ACTIVE', 'ALL', 'ENDED'];
const ACTIVE_STATUSES = new Set(['IN_PROGRESS', 'RETRY', 'PENDING_APPROVAL']);

function summarize(): ChildTodaySummary {
  const today = daysFromToday(0);
  const todayMissions = missions.filter((mission) => mission.dueDate === today);
  const count = (status: string) => todayMissions.filter((mission) => mission.status === status).length;
  return {
    totalCount: todayMissions.length,
    inProgressCount: count('IN_PROGRESS'),
    retryCount: count('RETRY'),
    pendingApprovalCount: count('PENDING_APPROVAL'),
  };
}

function filterMissions(filter: ChildMissionFilter) {
  const list = filter === 'ALL'
    ? missions
    : missions.filter((mission) => ACTIVE_STATUSES.has(mission.status) === (filter === 'ACTIVE'));
  return list.map(toHomeMission);
}

export const childHandlers = [
  http.get('*/api/v1/children/me/home', ({ request }) => {
    const url = new URL(request.url);
    if (!hasBearerToken(request)) {
      return problemResponse(url.pathname, 401, 'UNAUTHORIZED', 'Unauthorized', '액세스 토큰이 없음');
    }
    const raw = url.searchParams.get('filter') ?? 'ACTIVE';
    const filter = FILTERS.includes(raw as ChildMissionFilter) ? (raw as ChildMissionFilter) : 'ACTIVE';

    return HttpResponse.json({
      data: { growth: mockChildGrowth(), today: summarize(), missions: filterMissions(filter) },
    });
  }),
];
