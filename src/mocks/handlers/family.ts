import { http, HttpResponse } from 'msw';
import {
  INVITE_CODE_LENGTH,
  type AcceptInvitationRequest,
  type AcceptInvitationResult,
  type ChildProfile,
  type ChildProfileRequest,
  type CreateInvitationRequest,
  type FamilyInvitation,
} from '@/types/family/types';
import {
  NICKNAME_PATTERN,
  fileToDataUrl,
  hasBearerToken,
  issueTokens,
  problemResponse,
  readJsonBody,
  readJsonPart,
  validateOptionalImage,
} from '../utils';

const INVITE_TTL_MS = 5 * 60 * 1000;
// 기기 하나로도 흐름을 확인할 수 있도록, 보호자가 대기 화면(C07)에서 상태 조회를 시작하고
// 이 시간이 지나면 자녀가 수락한 것으로 본다.
const MOCK_AUTO_ACCEPT_MS = 8000;
const MOCK_FAMILY_ID = 31;
// 자녀 화면에서 바로 써 볼 수 있는 고정 초대 코드
export const MOCK_INVITE_CODE = '222222';

type InvitationRecord = FamilyInvitation & {
  autoAccept: boolean;
  firstPolledAt: number | null;
};

let nextInvitationId = 2;
let nextChildId = 41;
let nextChildProfileId = 101;

const children: ChildProfile[] = [];

const invitations: InvitationRecord[] = [
  {
    invitationId: 1,
    childId: null,
    code: MOCK_INVITE_CODE,
    inviteUrl: `/onboarding/code/?code=${MOCK_INVITE_CODE}`,
    status: 'PENDING',
    expiresAt: '2099-12-31T23:59:59Z',
    acceptedAt: null,
    childNickname: null,
    autoAccept: false,
    firstPolledAt: null,
  },
];

function refreshStatus(record: InvitationRecord, now = Date.now()) {
  if (record.status !== 'PENDING') return record;
  if (now >= Date.parse(record.expiresAt)) {
    record.status = 'EXPIRED';
  } else if (
    record.autoAccept &&
    record.firstPolledAt !== null &&
    now - record.firstPolledAt >= MOCK_AUTO_ACCEPT_MS
  ) {
    record.status = 'ACCEPTED';
    record.acceptedAt = new Date(now).toISOString();
    record.childNickname =
      children.find((child) => child.childId === record.childId)?.nickname ?? '우가';
  }
  return record;
}

function toResponse(record: InvitationRecord): FamilyInvitation {
  const { invitationId, childId, code, inviteUrl, status, expiresAt, acceptedAt, childNickname } =
    record;
  return { invitationId, childId, code, inviteUrl, status, expiresAt, acceptedAt, childNickname };
}

function generateCode() {
  const used = new Set(invitations.filter((it) => it.status === 'PENDING').map((it) => it.code));
  let code = '';
  do {
    code = Array.from({ length: INVITE_CODE_LENGTH }, () => Math.floor(Math.random() * 10)).join(
      '',
    );
  } while (used.has(code));
  return code;
}

function parseId(raw: string | readonly string[] | undefined): number | null {
  if (typeof raw !== 'string' || !/^\d+$/.test(raw)) return null;
  const id = Number(raw);
  return Number.isSafeInteger(id) && id >= 1 ? id : null;
}

function unauthorized(pathname: string) {
  return problemResponse(pathname, 401, 'UNAUTHORIZED', 'Unauthorized', '액세스 토큰이 없음');
}

function invalidNickname(pathname: string) {
  return problemResponse(
    pathname,
    400,
    'INVALID_NICKNAME',
    'Bad Request',
    '닉네임은 2~8자 영어/한글/숫자만 허용',
  );
}

function childNotFound(pathname: string) {
  return problemResponse(pathname, 404, 'CHILD_NOT_FOUND', 'Not Found', '자녀 프로필이 없음');
}

export const familyHandlers = [
  http.post('*/api/v1/families/children', async ({ request }) => {
    const { pathname } = new URL(request.url);
    if (!hasBearerToken(request)) return unauthorized(pathname);

    const form = await request.formData().catch(() => null);
    const body = await readJsonPart<ChildProfileRequest>(form?.get('request') ?? null);
    const nickname = typeof body?.nickname === 'string' ? body.nickname.trim() : '';
    if (!NICKNAME_PATTERN.test(nickname)) return invalidNickname(pathname);

    const image = form?.get('image') ?? null;
    const imageError = validateOptionalImage(pathname, image);
    if (imageError) return imageError;

    const child: ChildProfile = {
      childId: nextChildProfileId++,
      nickname,
      profileImageUrl: image instanceof File ? await fileToDataUrl(image) : null,
      createdAt: new Date().toISOString(),
    };
    children.push(child);
    return HttpResponse.json({ data: child }, { status: 201 });
  }),

  http.patch('*/api/v1/families/children/:id', async ({ request, params }) => {
    const { pathname } = new URL(request.url);
    if (!hasBearerToken(request)) return unauthorized(pathname);

    const childId = parseId(params.id);
    if (childId === null) {
      return problemResponse(
        pathname,
        400,
        'INVALID_CHILD_ID',
        'Bad Request',
        'id가 1 이상의 정수가 아님',
      );
    }
    const child = children.find((it) => it.childId === childId);
    if (!child) return childNotFound(pathname);

    const form = await request.formData().catch(() => null);
    const body = await readJsonPart<ChildProfileRequest>(form?.get('request') ?? null);
    if (body?.nickname !== undefined) {
      const nickname = typeof body.nickname === 'string' ? body.nickname.trim() : '';
      if (!NICKNAME_PATTERN.test(nickname)) return invalidNickname(pathname);
      child.nickname = nickname;
    }

    const image = form?.get('image') ?? null;
    const imageError = validateOptionalImage(pathname, image);
    if (imageError) return imageError;
    if (image instanceof File) child.profileImageUrl = await fileToDataUrl(image);

    return HttpResponse.json({ data: child });
  }),

  http.post('*/api/v1/families/invitations/accept', async ({ request }) => {
    const { pathname } = new URL(request.url);
    const body = await readJsonBody<AcceptInvitationRequest>(request);
    const code = body?.code;

    if (typeof code !== 'string' || !new RegExp(`^\\d{${INVITE_CODE_LENGTH}}$`).test(code)) {
      return problemResponse(
        pathname,
        400,
        'INVALID_INVITE_CODE',
        'Bad Request',
        `code가 ${INVITE_CODE_LENGTH}자리 숫자가 아님`,
      );
    }

    const candidates = invitations.filter((it) => it.code === code).map((it) => refreshStatus(it));
    const record =
      candidates.find((it) => it.status === 'PENDING') ??
      candidates.find((it) => it.status === 'EXPIRED') ??
      candidates.find((it) => it.status === 'ACCEPTED');

    if (!record) {
      return problemResponse(
        pathname,
        404,
        'INVITATION_NOT_FOUND',
        'Not Found',
        '해당 코드의 초대가 없음',
      );
    }
    if (record.status === 'EXPIRED') {
      return problemResponse(pathname, 410, 'INVITATION_EXPIRED', 'Gone', '초대 코드가 만료됨');
    }
    if (record.status === 'ACCEPTED') {
      return problemResponse(
        pathname,
        409,
        'INVITATION_ALREADY_USED',
        'Conflict',
        '이미 수락된 초대 코드',
      );
    }

    const childId = nextChildId++;
    // 고정 코드는 계속 테스트할 수 있도록 수락 처리하지 않는다.
    if (record.code !== MOCK_INVITE_CODE) {
      record.status = 'ACCEPTED';
      record.acceptedAt = new Date().toISOString();
      record.childNickname = '우가';
    }

    const result: AcceptInvitationResult = {
      ...issueTokens(childId),
      familyId: MOCK_FAMILY_ID,
      user: {
        userId: childId,
        nickname: '우가',
        role: 'CHILD',
        isNewUser: true,
        familyConnected: true,
      },
    };
    return HttpResponse.json({ data: result });
  }),

  http.post('*/api/v1/families/invitations', async ({ request }) => {
    const url = new URL(request.url);
    if (!hasBearerToken(request)) return unauthorized(url.pathname);

    const body = await readJsonBody<CreateInvitationRequest>(request);
    const childId = body?.childId;
    if (typeof childId !== 'number' || !Number.isSafeInteger(childId) || childId < 1) {
      return problemResponse(
        url.pathname,
        400,
        'INVALID_CHILD_ID',
        'Bad Request',
        'childId가 1 이상의 정수가 아님',
      );
    }
    if (!children.some((it) => it.childId === childId)) return childNotFound(url.pathname);

    // 자녀 한 명당 유효한 초대 코드는 하나만 둔다. 재생성하면 이전 코드는 취소된다.
    invitations.forEach((it) => {
      if (it.childId === childId && refreshStatus(it).status === 'PENDING') {
        it.status = 'CANCELED';
      }
    });

    const now = Date.now();
    const code = generateCode();
    const record: InvitationRecord = {
      invitationId: nextInvitationId++,
      childId,
      code,
      inviteUrl: `${url.origin}/onboarding/code/?code=${code}`,
      status: 'PENDING',
      expiresAt: new Date(now + INVITE_TTL_MS).toISOString(),
      acceptedAt: null,
      childNickname: null,
      autoAccept: true,
      firstPolledAt: null,
    };
    invitations.push(record);
    return HttpResponse.json({ data: toResponse(record) }, { status: 201 });
  }),

  http.get('*/api/v1/families/invitations/:id', ({ request, params }) => {
    const { pathname } = new URL(request.url);
    if (!hasBearerToken(request)) return unauthorized(pathname);

    const invitationId = parseId(params.id);
    if (invitationId === null) {
      return problemResponse(
        pathname,
        400,
        'INVALID_INVITATION_ID',
        'Bad Request',
        'id가 1 이상의 정수가 아님',
      );
    }

    const record = invitations.find((it) => it.invitationId === invitationId);
    if (!record) {
      return problemResponse(pathname, 404, 'INVITATION_NOT_FOUND', 'Not Found', '초대가 없음');
    }
    record.firstPolledAt ??= Date.now();
    return HttpResponse.json({ data: toResponse(refreshStatus(record)) });
  }),

  http.delete('*/api/v1/families/invitations/:id', ({ request, params }) => {
    const { pathname } = new URL(request.url);
    if (!hasBearerToken(request)) return unauthorized(pathname);

    const invitationId = parseId(params.id);
    if (invitationId === null) {
      return problemResponse(
        pathname,
        400,
        'INVALID_INVITATION_ID',
        'Bad Request',
        'id가 1 이상의 정수가 아님',
      );
    }

    const record = invitations.find((it) => it.invitationId === invitationId);
    if (!record) {
      return problemResponse(pathname, 404, 'INVITATION_NOT_FOUND', 'Not Found', '초대가 없음');
    }
    if (refreshStatus(record).status === 'ACCEPTED') {
      return problemResponse(
        pathname,
        409,
        'INVITATION_ALREADY_USED',
        'Conflict',
        '이미 수락된 초대는 취소할 수 없음',
      );
    }

    record.status = 'CANCELED';
    return new HttpResponse(null, { status: 204 });
  }),
];
