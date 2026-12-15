import { http, HttpResponse } from 'msw';
import type { ChildChatRoom, ChildChatTab, ChildMissionRequestInput } from '@/types/child/mission';
import {
  addRequestedMission,
  chatStatusOf,
  findMission,
  messagesOf,
  missions,
  pushMessage,
  requestedIds,
  requestedMissions,
  toHomeMission,
  unreadByRoom,
  type MissionRecord,
} from '../childData';
import {
  fileToDataUrl,
  hasBearerToken,
  problemResponse,
  readJsonBody,
  readJsonPart,
  validateOptionalImage,
} from '../utils';

const ACTIVE = new Set(['IN_PROGRESS', 'RETRY', 'PENDING_APPROVAL']);

function unauthorized(pathname: string) {
  return problemResponse(pathname, 401, 'UNAUTHORIZED', 'Unauthorized', '액세스 토큰이 없음');
}

function notFound(pathname: string) {
  return problemResponse(pathname, 404, 'MISSION_NOT_FOUND', 'Not Found', '미션이 없음');
}

function parseId(raw: unknown) {
  const id = Number(raw);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

function allMissions() {
  return [...missions, ...requestedMissions];
}

function toRoom(record: MissionRecord): ChildChatRoom {
  const last = messagesOf(record).at(-1);
  const preview =
    last?.type === 'TEXT' ? last.text : last?.type === 'PHOTO' ? '사진을 보냈어요.' : '보호자와 미션 이야기를 나눠요.';
  return {
    chatRoomId: record.chatRoomId,
    missionId: record.missionId,
    title: record.title,
    preview,
    status: chatStatusOf(record),
    updatedAt: last?.sentAt ?? record.createdAt,
    unreadCount: unreadByRoom.get(record.chatRoomId) ?? 0,
    thumbnailUrl: record.thumbnailUrl,
  };
}

function tabOf(record: MissionRecord): ChildChatTab {
  if (requestedIds.has(record.missionId)) return 'REQUEST';
  return ACTIVE.has(record.status) ? 'IN_PROGRESS' : 'ENDED';
}

async function readVerification(request: Request, pathname: string) {
  const form = await request.formData();
  const image = form.get('image');
  const invalid = validateOptionalImage(pathname, image);
  if (invalid) return { error: invalid };
  const body = await readJsonPart<{ message: string }>(form.get('request'));
  return {
    photoUrl: image instanceof File ? await fileToDataUrl(image) : null,
    message: typeof body?.message === 'string' ? body.message.slice(0, 400) : '',
  };
}

export const childMissionHandlers = [
  http.get('*/api/v1/children/me/missions', ({ request }) => {
    const url = new URL(request.url);
    if (!hasBearerToken(request)) return unauthorized(url.pathname);
    const date = url.searchParams.get('date') ?? '';
    const sort = url.searchParams.get('sort') === 'DUE' ? 'DUE' : 'LATEST';

    const dayMissions = missions.filter((mission) => mission.dueDate === date);
    const completedCount = dayMissions.filter((mission) => mission.status === 'SUCCESS').length;
    const list = missions
      .filter((mission) => ACTIVE.has(mission.status) || mission.dueDate === date)
      .sort((a, b) =>
        sort === 'DUE'
          ? a.dueDate.localeCompare(b.dueDate)
          : b.createdAt.localeCompare(a.createdAt),
      );

    return HttpResponse.json({
      data: {
        today: {
          totalCount: dayMissions.length,
          completedCount,
          incompleteCount: dayMissions.length - completedCount,
          items: dayMissions.map(({ missionId, title, points }) => ({ missionId, title, points })),
        },
        missions: list.map(toHomeMission),
      },
    });
  }),

  http.get('*/api/v1/children/me/missions/:missionId', ({ request, params }) => {
    const { pathname } = new URL(request.url);
    if (!hasBearerToken(request)) return unauthorized(pathname);
    const record = findMission(parseId(params.missionId) ?? -1);
    if (!record) return notFound(pathname);
    const { thumbnailUrl: _thumbnail, createdAt: _created, ...detail } = record;
    return HttpResponse.json({ data: detail });
  }),

  http.post('*/api/v1/children/me/missions/:missionId/verification', async ({ request, params }) => {
    const { pathname } = new URL(request.url);
    if (!hasBearerToken(request)) return unauthorized(pathname);
    const record = findMission(parseId(params.missionId) ?? -1);
    if (!record) return notFound(pathname);
    const parsed = await readVerification(request, pathname);
    if ('error' in parsed) return parsed.error;
    if (!parsed.photoUrl) {
      return problemResponse(pathname, 400, 'IMAGE_REQUIRED', 'Bad Request', '인증 사진이 필요함');
    }
    record.verification = {
      photoUrl: parsed.photoUrl,
      verifiedAt: new Date().toISOString().slice(0, 10),
      message: parsed.message,
    };
    record.thumbnailUrl = parsed.photoUrl;
    record.status = 'PENDING_APPROVAL';
    record.retryReason = null;
    pushMessage(record, { type: 'NOTICE', highlight: '해이니', text: '가 미션을 인증했어요', sentAt: new Date().toISOString() });
    pushMessage(record, { type: 'PHOTO', sender: 'ME', photoUrl: parsed.photoUrl, sentAt: new Date().toISOString() });
    return new HttpResponse(null, { status: 201 });
  }),

  http.put('*/api/v1/children/me/missions/:missionId/verification', async ({ request, params }) => {
    const { pathname } = new URL(request.url);
    if (!hasBearerToken(request)) return unauthorized(pathname);
    const record = findMission(parseId(params.missionId) ?? -1);
    if (!record?.verification) return notFound(pathname);
    if (record.status !== 'PENDING_APPROVAL') {
      return problemResponse(pathname, 409, 'VERIFICATION_LOCKED', 'Conflict', '승인 후에는 수정 불가');
    }
    const parsed = await readVerification(request, pathname);
    if ('error' in parsed) return parsed.error;
    record.verification = {
      ...record.verification,
      photoUrl: parsed.photoUrl ?? record.verification.photoUrl,
      message: parsed.message,
    };
    record.thumbnailUrl = record.verification.photoUrl;
    return new HttpResponse(null, { status: 204 });
  }),

  http.post('*/api/v1/children/me/mission-requests', async ({ request }) => {
    const { pathname } = new URL(request.url);
    if (!hasBearerToken(request)) return unauthorized(pathname);
    const body = await readJsonBody<ChildMissionRequestInput>(request);
    const title = typeof body?.title === 'string' ? body.title.trim() : '';
    const points = Number(body?.points);
    const dueDate = typeof body?.dueDate === 'string' ? body.dueDate : '';
    if (!title || !Number.isInteger(points) || points <= 0 || !/^\d{4}-\d{2}-\d{2}$/.test(dueDate)) {
      return problemResponse(pathname, 400, 'INVALID_REQUEST', 'Bad Request', '미션명·포인트·마감일 필요');
    }
    const record = addRequestedMission({ title, points, dueDate });
    if (body?.message) {
      pushMessage(record, { type: 'TEXT', sender: 'ME', text: String(body.message).slice(0, 400), sentAt: new Date().toISOString() });
    }
    return HttpResponse.json({ data: { chatRoomId: record.chatRoomId } }, { status: 201 });
  }),

  http.get('*/api/v1/children/me/chat-rooms', ({ request }) => {
    const url = new URL(request.url);
    if (!hasBearerToken(request)) return unauthorized(url.pathname);
    const tab = (url.searchParams.get('tab') ?? 'IN_PROGRESS') as ChildChatTab;
    const latest = url.searchParams.get('sort') === 'LATEST';
    const rooms = allMissions()
      .filter((record) => tabOf(record) === tab)
      .map(toRoom)
      .sort((a, b) => (latest ? b.updatedAt.localeCompare(a.updatedAt) : a.chatRoomId - b.chatRoomId));
    const requestUnreadCount = allMissions()
      .filter((record) => tabOf(record) === 'REQUEST')
      .reduce((sum, record) => sum + (unreadByRoom.get(record.chatRoomId) ?? 0), 0);
    return HttpResponse.json({
      data: {
        reviewCount: rooms.filter((room) => room.unreadCount > 0).length,
        requestUnreadCount,
        rooms,
      },
    });
  }),

  http.get('*/api/v1/children/me/chat-rooms/:chatRoomId', ({ request, params }) => {
    const { pathname } = new URL(request.url);
    if (!hasBearerToken(request)) return unauthorized(pathname);
    const id = parseId(params.chatRoomId);
    const record = allMissions().find((item) => item.chatRoomId === id);
    if (!record) return problemResponse(pathname, 404, 'CHAT_ROOM_NOT_FOUND', 'Not Found', '채팅방이 없음');
    unreadByRoom.set(record.chatRoomId, 0);
    const { missionId, title, description, dueDate, points } = record;
    return HttpResponse.json({
      data: {
        chatRoomId: record.chatRoomId,
        mission: { missionId, title, description, dueDate, points },
        status: chatStatusOf(record),
        thumbnailUrl: record.thumbnailUrl,
        messages: messagesOf(record),
      },
    });
  }),

  http.post('*/api/v1/children/me/chat-rooms/:chatRoomId/messages', async ({ request, params }) => {
    const { pathname } = new URL(request.url);
    if (!hasBearerToken(request)) return unauthorized(pathname);
    const id = parseId(params.chatRoomId);
    const record = allMissions().find((item) => item.chatRoomId === id);
    if (!record) return problemResponse(pathname, 404, 'CHAT_ROOM_NOT_FOUND', 'Not Found', '채팅방이 없음');
    const sentAt = new Date().toISOString();

    if ((request.headers.get('Content-Type') ?? '').includes('multipart/form-data')) {
      const form = await request.formData();
      const image = form.get('image');
      const invalid = validateOptionalImage(pathname, image);
      if (invalid) return invalid;
      if (!(image instanceof File)) {
        return problemResponse(pathname, 400, 'IMAGE_REQUIRED', 'Bad Request', '사진이 필요함');
      }
      pushMessage(record, { type: 'PHOTO', sender: 'ME', photoUrl: await fileToDataUrl(image), sentAt });
    } else {
      const body = await readJsonBody<{ text: string }>(request);
      const text = typeof body?.text === 'string' ? body.text.trim() : '';
      if (!text) return problemResponse(pathname, 400, 'INVALID_REQUEST', 'Bad Request', '메시지가 비어 있음');
      pushMessage(record, { type: 'TEXT', sender: 'ME', text: text.slice(0, 1000), sentAt });
    }
    return new HttpResponse(null, { status: 201 });
  }),

  http.get('*/api/v1/children/me/settings', ({ request }) => {
    const { pathname } = new URL(request.url);
    if (!hasBearerToken(request)) return unauthorized(pathname);
    return HttpResponse.json({
      data: {
        nickname: '해이니',
        profileImageUrl: null,
        loginProvider: null,
        loginAccount: null,
        guardian: { name: '노서현', relation: '부모', profileImageUrl: null },
      },
    });
  }),
];
