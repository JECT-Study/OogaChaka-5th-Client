import { http, HttpResponse } from 'msw';
import type { Family, FamilyMember, JoinFamilyRequest } from '@/types/family/types';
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
const MOCK_PARENT_ID = 21;
const MOCK_CHILD_ID = 42;
export const MOCK_INVITE_CODE = '222222';

let family: Family | null = null;
let childJoined = false;

const unauthorized = (pathname: string) =>
  problemResponse(pathname, 401, 'UNAUTHORIZED', 'Unauthorized', '인증이 필요합니다.');

const ok = <T,>(data: T, status = 200) => HttpResponse.json({ code: 'OK', message: 'OK', data }, { status });

function newCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  return Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
}

function newInvite() {
  return {
    inviteCode: newCode(),
    inviteCodeExpiresAt: new Date(Date.now() + INVITE_TTL_MS).toISOString(),
  };
}

function joinResult(isNewUser: boolean) {
  return { userId: MOCK_CHILD_ID, isNewUser, tokens: { tokenType: 'Bearer', ...issueTokens(MOCK_CHILD_ID) } };
}

const familyHandlersAll = [
  http.post('*/api/v1/families', async ({ request }) => {
    const { pathname } = new URL(request.url);
    if (!hasBearerToken(request)) return unauthorized(pathname);
    if (family) {
      return problemResponse(pathname, 409, 'FAMILY_ALREADY_EXISTS', 'Conflict', '이미 가족에 속한 사용자');
    }
    const form = await request.formData();
    const body = await readJsonPart<{ childNickname: string }>(form.get('request'));
    const nickname = body?.childNickname?.trim() ?? '';
    if (!NICKNAME_PATTERN.test(nickname)) {
      return problemResponse(pathname, 400, 'INVALID_REQUEST', 'Bad Request', '닉네임 형식 오류');
    }
    const file = form.get('file');
    if (file === null) {
      return problemResponse(pathname, 400, 'INVALID_REQUEST', 'Bad Request', '파일 누락');
    }
    const invalid = validateOptionalImage(pathname, file);
    if (invalid) return invalid;

    const members: FamilyMember[] = [
      { userId: MOCK_PARENT_ID, nickname: '우가', profileImageUrl: null, familyRole: 'PARENT', connected: true },
      {
        userId: MOCK_CHILD_ID,
        nickname,
        profileImageUrl: file instanceof File ? await fileToDataUrl(file) : null,
        familyRole: 'CHILD',
        connected: false,
      },
    ];
    family = { familyId: 5, ...newInvite(), members };
    childJoined = false;
    return ok(family, 201);
  }),

  http.post('*/api/v1/families/me/invite-code', ({ request }) => {
    const { pathname } = new URL(request.url);
    if (!hasBearerToken(request)) return unauthorized(pathname);
    if (!family) return problemResponse(pathname, 404, 'FAMILY_NOT_FOUND', 'Not Found', '가족 없음');
    const invite = newInvite();
    family = { ...family, ...invite };
    return ok(invite);
  }),

  http.get('*/api/v1/families/me', ({ request }) => {
    const { pathname } = new URL(request.url);
    if (!hasBearerToken(request)) return unauthorized(pathname);
    if (!family) return problemResponse(pathname, 404, 'FAMILY_NOT_FOUND', 'Not Found', '가족 없음');
    const valid = family.inviteCodeExpiresAt && Date.parse(family.inviteCodeExpiresAt) > Date.now();
    return ok({
      ...family,
      inviteCode: valid ? family.inviteCode : null,
      inviteCodeExpiresAt: valid ? family.inviteCodeExpiresAt : null,
    });
  }),

  http.post('*/api/v1/families/join', async ({ request }) => {
    const { pathname } = new URL(request.url);
    const body = await readJsonBody<JoinFamilyRequest>(request);
    const code = body?.inviteCode?.trim().toUpperCase() ?? '';
    if (!/^[0-9A-Z]{6}$/.test(code)) {
      return problemResponse(pathname, 400, 'INVALID_REQUEST', 'Bad Request', '코드 형식 오류');
    }
    if (code === MOCK_INVITE_CODE) return ok(joinResult(true));

    const valid =
      family?.inviteCode === code &&
      family.inviteCodeExpiresAt !== null &&
      Date.parse(family.inviteCodeExpiresAt) > Date.now();
    if (!family || !valid) {
      return problemResponse(pathname, 404, 'FAMILY_INVITE_CODE_NOT_FOUND', 'Not Found', '코드 없음');
    }
    const isNewUser = !childJoined;
    childJoined = true;
    family = {
      ...family,
      inviteCode: null,
      inviteCodeExpiresAt: null,
      members: family.members.map((member) =>
        member.familyRole === 'CHILD' ? { ...member, connected: true } : member,
      ),
    };
    return ok(joinResult(isNewUser));
  }),
];

export const familyHandlers =
  process.env.NEXT_PUBLIC_MOCK_FAMILY === 'true' ? familyHandlersAll : [];
