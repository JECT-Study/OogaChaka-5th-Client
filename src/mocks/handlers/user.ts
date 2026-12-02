import { http, HttpResponse } from 'msw';
import type { MyProfile, UpdateMyProfileRequest } from '@/types/user/types';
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
  marketingAgreed: false,
};

export const userHandlers = [
  http.put('*/api/v1/users/me/profile', async ({ request }) => {
    const { pathname } = new URL(request.url);
    if (!hasBearerToken(request)) {
      return problemResponse(pathname, 401, 'UNAUTHORIZED', 'Unauthorized', '액세스 토큰이 없음');
    }

    const form = await request.formData().catch(() => null);
    const body = await readJsonPart<UpdateMyProfileRequest>(form?.get('request') ?? null);
    const nickname = typeof body?.nickname === 'string' ? body.nickname.trim() : '';

    if (!NICKNAME_PATTERN.test(nickname)) {
      return problemResponse(
        pathname,
        400,
        'INVALID_NICKNAME',
        'Bad Request',
        '닉네임은 2~8자 영어/한글/숫자만 허용',
      );
    }
    if (body?.termsAgreed !== true) {
      return problemResponse(pathname, 400, 'TERMS_NOT_AGREED', 'Bad Request', '필수 약관 미동의');
    }

    const image = form?.get('image') ?? null;
    const imageError = validateOptionalImage(pathname, image);
    if (imageError) return imageError;

    profile = {
      ...profile,
      nickname,
      marketingAgreed: body.marketingAgreed === true,
      profileImageUrl: image instanceof File ? await fileToDataUrl(image) : profile.profileImageUrl,
    };
    return HttpResponse.json({ data: profile });
  }),
];
