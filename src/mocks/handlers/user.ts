import { http, HttpResponse } from 'msw';
import type { MyProfile } from '@/types/user/types';
import {
  NICKNAME_PATTERN,
  fileToDataUrl,
  hasBearerToken,
  problemResponse,
  readJsonPart,
  validateOptionalImage,
} from '../utils';

const MOCK_PARENT_ID = 21;

let profile: MyProfile = {
  userId: MOCK_PARENT_ID,
  nickname: '보호자',
  profileImageUrl: null,
  familyRole: null,
};

let pushEnabled = true;

const unauthorized = (pathname: string) =>
  problemResponse(pathname, 401, 'UNAUTHORIZED', 'Unauthorized', '액세스 토큰이 없음');

const ok = <T,>(data: T) => HttpResponse.json({ code: 'OK', message: 'OK', data });

export const userHandlers = [
  http.get('*/api/v1/users/me', ({ request }) => {
    const { pathname } = new URL(request.url);
    if (!hasBearerToken(request)) return unauthorized(pathname);
    return ok(profile);
  }),

  http.patch('*/api/v1/users/me', async ({ request }) => {
    const { pathname } = new URL(request.url);
    if (!hasBearerToken(request)) return unauthorized(pathname);

    const isMultipart = request.headers.get('content-type')?.includes('multipart/form-data');
    const form = isMultipart ? await request.formData() : null;
    const body = form
      ? await readJsonPart<{ nickname?: string }>(form.get('request'))
      : ((await request.json().catch(() => null)) as { nickname?: string } | null);
    const nickname = typeof body?.nickname === 'string' ? body.nickname.trim() : profile.nickname;

    if (!NICKNAME_PATTERN.test(nickname)) {
      return problemResponse(pathname, 400, 'INVALID_REQUEST', 'Bad Request', '닉네임 형식 오류');
    }

    const file = form?.get('file') ?? null;
    const imageError = validateOptionalImage(pathname, file);
    if (imageError) return imageError;

    profile = {
      ...profile,
      nickname,
      profileImageUrl: file instanceof File ? await fileToDataUrl(file) : profile.profileImageUrl,
    };
    return ok(profile);
  }),

  http.get('*/api/v1/users/me/push-preference', ({ request }) => {
    const { pathname } = new URL(request.url);
    if (!hasBearerToken(request)) return unauthorized(pathname);
    return ok({ enabled: pushEnabled });
  }),

  http.put('*/api/v1/users/me/push-preference', async ({ request }) => {
    const { pathname } = new URL(request.url);
    if (!hasBearerToken(request)) return unauthorized(pathname);
    const body = (await request.json().catch(() => null)) as { enabled?: unknown } | null;
    if (typeof body?.enabled !== 'boolean') {
      return problemResponse(pathname, 400, 'INVALID_REQUEST', 'Bad Request', 'enabled 누락');
    }
    pushEnabled = body.enabled;
    return ok({ enabled: pushEnabled });
  }),
];
