import dayjs from 'dayjs';
import { http, HttpResponse } from 'msw';
import type { FamilyResponse } from '@/types/family/types';
import type {
  MissionCreateRequest,
  MissionDecisionRequest,
  MissionDetailResponse,
  MissionHistoryResponse,
  MissionResponse,
  MissionStatus,
} from '@/types/mission/types';

const PARENT_USER = {
  userId: 41,
  nickname: '우가',
  familyRole: 'PARENT' as const,
};

const CHILD_USER = {
  userId: 42,
  nickname: '해이니',
  familyRole: 'CHILD' as const,
};

const MOCK_FAMILY: FamilyResponse = {
  familyId: 5,
  inviteCode: 'K7MP2Q',
  inviteCodeExpiresAt: dayjs().add(5, 'minute').toISOString(),
  members: [
    {
      ...PARENT_USER,
      profileImageUrl: null,
      connected: true,
    },
    {
      ...CHILD_USER,
      profileImageUrl: '/figma/chat-child-avatar.png',
      connected: true,
    },
  ],
};

const todayStr = dayjs().format('YYYY-MM-DD');
const yesterdayStr = dayjs().subtract(1, 'day').format('YYYY-MM-DD');
const inThreeDaysStr = dayjs().add(3, 'day').format('YYYY-MM-DD');

let nextMissionId = 100;
let nextHistoryId = 1000;

const missions: MissionDetailResponse[] = [
  {
    missionId: 1,
    title: '학교 준비물 챙기기',
    content: '내일 수업 준비물을 모두 챙기고 가방 사진을 찍어 인증해요.',
    startDate: todayStr,
    endDate: todayStr,
    rewardPoint: 300,
    status: 'TODO',
    createdBy: PARENT_USER,
    assignedChild: CHILD_USER,
    completedAt: null,
    completionImageUrl: null,
    completionMessage: null,
    completionRequestedAt: null,
    rejectionReason: null,
  },
  {
    missionId: 2,
    title: '강아지 산책 미션',
    content: '다롱이랑 공원 한 바퀴 산책하고 인증 사진을 보내주세요.',
    startDate: todayStr,
    endDate: inThreeDaysStr,
    rewardPoint: 400,
    status: 'VERIFICATION_REQUESTED',
    createdBy: PARENT_USER,
    assignedChild: CHILD_USER,
    completedAt: null,
    completionImageUrl: '/figma/chat-mission-photo.png',
    completionMessage: '산책 다녀왔어요!',
    completionRequestedAt: dayjs().subtract(1, 'hour').toISOString(),
    rejectionReason: null,
  },
  {
    missionId: 3,
    title: '다롱이 밥 챙겨주기',
    content: '사료와 물을 챙겨주고 사진을 찍어 인증해요.',
    startDate: todayStr,
    endDate: inThreeDaysStr,
    rewardPoint: 400,
    status: 'PROPOSED',
    createdBy: CHILD_USER,
    assignedChild: CHILD_USER,
    completedAt: null,
    completionImageUrl: null,
    completionMessage: null,
    completionRequestedAt: null,
    rejectionReason: null,
  },
  {
    missionId: 4,
    title: '책 한 권 읽기',
    content: '읽고 싶은 책을 골라 끝까지 읽어요.',
    startDate: yesterdayStr,
    endDate: yesterdayStr,
    rewardPoint: 200,
    status: 'COMPLETED',
    createdBy: PARENT_USER,
    assignedChild: CHILD_USER,
    completedAt: dayjs().subtract(1, 'day').toISOString(),
    completionImageUrl: '/figma/chat-mission-photo.png',
    completionMessage: '재미있게 다 읽었어요!',
    completionRequestedAt: dayjs().subtract(1, 'day').subtract(1, 'hour').toISOString(),
    rejectionReason: null,
  },
];

const historiesByMissionId = new Map<number, MissionHistoryResponse[]>([
  [
    2,
    [
      {
        historyId: 101,
        actionType: 'CREATED',
        actor: PARENT_USER,
        message: null,
        imageUrl: null,
        createdAt: dayjs().subtract(3, 'hour').toISOString(),
      },
      {
        historyId: 102,
        actionType: 'COMPLETION_REQUESTED',
        actor: CHILD_USER,
        message: '산책 다녀왔어요!',
        imageUrl: '/figma/chat-mission-photo.png',
        createdAt: dayjs().subtract(1, 'hour').toISOString(),
      },
    ],
  ],
  [
    3,
    [
      {
        historyId: 103,
        actionType: 'REGISTRATION_REQUESTED',
        actor: CHILD_USER,
        message: '이번 주 미션으로 이거 할래요!',
        imageUrl: null,
        createdAt: dayjs().subtract(2, 'hour').toISOString(),
      },
    ],
  ],
]);

function toSummaryItem(detail: MissionDetailResponse): MissionResponse {
  return {
    missionId: detail.missionId,
    title: detail.title,
    rewardPoint: detail.rewardPoint,
    status: detail.status,
    startDate: detail.startDate,
    endDate: detail.endDate,
  };
}

function includesDate(mission: MissionDetailResponse, date: string): boolean {
  return mission.startDate <= date && date <= mission.endDate;
}

function errorResponse(status: number, code: string, message: string) {
  return HttpResponse.json({ code, message, data: null }, { status });
}

export const missionHandlers = [
  http.get('*/api/v1/families/me', () => {
    return HttpResponse.json({
      code: 'SUCCESS',
      message: 'OK',
      data: MOCK_FAMILY,
    });
  }),

  http.get('*/api/v1/missions/summary', ({ request }) => {
    const url = new URL(request.url);
    const date = url.searchParams.get('date');
    if (!date) {
      return errorResponse(400, 'INVALID_REQUEST', 'date 파라미터가 필요합니다.');
    }

    const activeOnDate = missions.filter(
      (m) => includesDate(m, date) && m.status !== 'PROPOSED' && m.status !== 'PROPOSAL_REJECTED',
    );
    const completed = activeOnDate.filter((m) => m.status === 'COMPLETED').length;

    return HttpResponse.json({
      code: 'SUCCESS',
      message: 'OK',
      data: {
        total: activeOnDate.length,
        completed,
        incomplete: activeOnDate.length - completed,
      },
    });
  }),

  http.get('*/api/v1/missions/registration-requests', ({ request }) => {
    const url = new URL(request.url);
    const date = url.searchParams.get('date');
    const statuses = url.searchParams.getAll('statuses') as MissionStatus[];

    const filtered = missions
      .filter((m) => m.createdBy.familyRole === 'CHILD')
      .filter((m) => !date || includesDate(m, date))
      .filter((m) => statuses.length === 0 || statuses.includes(m.status))
      .map(toSummaryItem);

    return HttpResponse.json({
      code: 'SUCCESS',
      message: 'OK',
      data: filtered,
    });
  }),

  http.get('*/api/v1/missions/completion-requests', ({ request }) => {
    const url = new URL(request.url);
    const date = url.searchParams.get('date');
    const statuses = url.searchParams.getAll('statuses') as MissionStatus[];

    const filtered = missions
      .filter(
        (m) =>
          m.status === 'VERIFICATION_REQUESTED' ||
          m.status === 'REJECTED' ||
          m.status === 'COMPLETED',
      )
      .filter((m) => !date || includesDate(m, date))
      .filter((m) => statuses.length === 0 || statuses.includes(m.status))
      .map(toSummaryItem);

    return HttpResponse.json({
      code: 'SUCCESS',
      message: 'OK',
      data: filtered,
    });
  }),

  http.get('*/api/v1/missions', ({ request }) => {
    const url = new URL(request.url);
    const date = url.searchParams.get('date');
    if (!date) {
      return errorResponse(400, 'INVALID_REQUEST', 'date 파라미터가 필요합니다.');
    }
    const statuses = url.searchParams.getAll('statuses') as MissionStatus[];

    const filtered = missions
      .filter((m) => includesDate(m, date))
      .filter((m) =>
        statuses.length > 0 ? statuses.includes(m.status) : m.status !== 'PROPOSAL_REJECTED',
      )
      .sort((a, b) => a.missionId - b.missionId)
      .map(toSummaryItem);

    return HttpResponse.json({
      code: 'SUCCESS',
      message: 'OK',
      data: filtered,
    });
  }),

  http.post('*/api/v1/missions', async ({ request }) => {
    const body = (await request.json()) as MissionCreateRequest;
    if (!body?.title?.trim() || !body.endDate || !body.assignedChildId) {
      return errorResponse(400, 'INVALID_REQUEST', '필수 입력값이 누락되었습니다.');
    }

    const created: MissionDetailResponse = {
      missionId: nextMissionId++,
      title: body.title.trim(),
      content: body.content?.trim() || null,
      startDate: dayjs().format('YYYY-MM-DD'),
      endDate: body.endDate,
      rewardPoint: body.rewardPoint,
      status: 'TODO',
      createdBy: PARENT_USER,
      assignedChild: CHILD_USER,
      completedAt: null,
      completionImageUrl: null,
      completionMessage: null,
      completionRequestedAt: null,
      rejectionReason: null,
    };
    missions.push(created);
    historiesByMissionId.set(created.missionId, [
      {
        historyId: nextHistoryId++,
        actionType: 'CREATED',
        actor: PARENT_USER,
        message: null,
        imageUrl: null,
        createdAt: new Date().toISOString(),
      },
    ]);

    return HttpResponse.json(
      { code: 'SUCCESS', message: 'Created', data: toSummaryItem(created) },
      { status: 201 },
    );
  }),

  http.get('*/api/v1/missions/:id/histories', ({ params }) => {
    const id = Number(params.id);
    const mission = missions.find((m) => m.missionId === id);
    if (!mission) {
      return errorResponse(404, 'MISSION_NOT_FOUND', '미션을 찾을 수 없습니다.');
    }

    return HttpResponse.json({
      code: 'SUCCESS',
      message: 'OK',
      data: historiesByMissionId.get(id) ?? [],
    });
  }),

  http.get('*/api/v1/missions/:id', ({ params }) => {
    const id = Number(params.id);
    const mission = missions.find((m) => m.missionId === id);
    if (!mission) {
      return errorResponse(404, 'MISSION_NOT_FOUND', '미션을 찾을 수 없습니다.');
    }

    return HttpResponse.json({
      code: 'SUCCESS',
      message: 'OK',
      data: mission,
    });
  }),

  http.post('*/api/v1/missions/:id/registration-decision', async ({ params, request }) => {
    const id = Number(params.id);
    const mission = missions.find((m) => m.missionId === id);
    if (!mission) {
      return errorResponse(404, 'MISSION_NOT_FOUND', '미션을 찾을 수 없습니다.');
    }
    if (mission.status !== 'PROPOSED') {
      return errorResponse(409, 'MISSION_INVALID_STATUS', '처리할 수 없는 상태입니다.');
    }

    const body = (await request.json()) as MissionDecisionRequest;
    if (!body.approved && !body.message?.trim()) {
      return errorResponse(400, 'INVALID_REQUEST', '반려 사유가 필요합니다.');
    }

    mission.status = body.approved ? 'TODO' : 'PROPOSAL_REJECTED';
    if (body.approved) {
      mission.startDate = dayjs().format('YYYY-MM-DD');
    } else {
      mission.rejectionReason = body.message?.trim() ?? null;
    }

    const list = historiesByMissionId.get(id) ?? [];
    list.push({
      historyId: nextHistoryId++,
      actionType: body.approved ? 'REGISTRATION_APPROVED' : 'REGISTRATION_REJECTED',
      actor: PARENT_USER,
      message: body.message?.trim() || null,
      imageUrl: null,
      createdAt: new Date().toISOString(),
    });
    historiesByMissionId.set(id, list);

    return HttpResponse.json({
      code: 'SUCCESS',
      message: 'OK',
      data: toSummaryItem(mission),
    });
  }),

  http.post('*/api/v1/missions/:id/completion-decision', async ({ params, request }) => {
    const id = Number(params.id);
    const mission = missions.find((m) => m.missionId === id);
    if (!mission) {
      return errorResponse(404, 'MISSION_NOT_FOUND', '미션을 찾을 수 없습니다.');
    }
    if (mission.status !== 'VERIFICATION_REQUESTED') {
      return errorResponse(409, 'MISSION_INVALID_STATUS', '처리할 수 없는 상태입니다.');
    }

    const body = (await request.json()) as MissionDecisionRequest;
    if (!body.approved && !body.message?.trim()) {
      return errorResponse(400, 'INVALID_REQUEST', '반려 사유가 필요합니다.');
    }

    mission.status = body.approved ? 'COMPLETED' : 'REJECTED';
    if (body.approved) {
      mission.completedAt = new Date().toISOString();
    } else {
      mission.rejectionReason = body.message?.trim() ?? null;
    }

    const list = historiesByMissionId.get(id) ?? [];
    list.push({
      historyId: nextHistoryId++,
      actionType: body.approved ? 'COMPLETION_APPROVED' : 'COMPLETION_REJECTED',
      actor: PARENT_USER,
      message: body.message?.trim() || null,
      imageUrl: null,
      createdAt: new Date().toISOString(),
    });
    historiesByMissionId.set(id, list);

    return HttpResponse.json({
      code: 'SUCCESS',
      message: 'OK',
      data: toSummaryItem(mission),
    });
  }),
];
