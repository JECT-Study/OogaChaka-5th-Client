// import { http, HttpResponse } from 'msw';
// import type { AuthSession, SocialLoginRequest, SocialProvider } from '@/types/auth/types';
// import { issueTokens, problemResponse, readJsonBody } from '../utils';

// const PROVIDERS: readonly SocialProvider[] = ['KAKAO', 'NAVER', 'GOOGLE'];
// const MOCK_PARENT_ID = 21;
// // 인가 코드가 이 값이면 소셜 로그인 실패(401)를 재현한다.
// export const MOCK_FAILED_AUTH_CODE = 'dev-fail-code';

// export const authHandlers = [
//   http.post('*/api/v1/auth/social-login', async ({ request }) => {
//     const { pathname } = new URL(request.url);
//     const body = await readJsonBody<SocialLoginRequest>(request);

//     if (
//       !body ||
//       !PROVIDERS.includes(body.provider as SocialProvider) ||
//       typeof body.code !== 'string' ||
//       body.code.length === 0 ||
//       typeof body.state !== 'string' ||
//       body.state.length === 0
//     ) {
//       return problemResponse(
//         pathname,
//         400,
//         'INVALID_SOCIAL_LOGIN_REQUEST',
//         'Bad Request',
//         'provider는 대문자(KAKAO/NAVER/GOOGLE)이고 code, state가 필요함',
//       );
//     }

//     if (body.code === MOCK_FAILED_AUTH_CODE) {
//       return problemResponse(
//         pathname,
//         401,
//         'AUTH_SOCIAL_LOGIN_FAILED',
//         'Unauthorized',
//         '소셜 제공자에서 사용자 정보를 확인하지 못함',
//       );
//     }

//     const session: AuthSession = {
//       ...issueTokens(MOCK_PARENT_ID),
//       user: {
//         userId: MOCK_PARENT_ID,
//         nickname: '보호자',
//         role: 'PARENT',
//         isNewUser: true,
//         familyConnected: false,
//       },
//     };
//     return HttpResponse.json({ data: session });
//   }),
// ];

// import { http, HttpResponse } from 'msw';
// import type { AuthSession, SocialLoginRequest, SocialProvider } from '@/types/auth/types';
// import { issueTokens, problemResponse, readJsonBody } from '../utils';

// const PROVIDERS: readonly SocialProvider[] = ['KAKAO', 'NAVER', 'GOOGLE'];
// const MOCK_PARENT_ID = 21;
export const MOCK_FAILED_AUTH_CODE = 'dev-fail-code';

export const authHandlers: never[] = [];

// export const authHandlers = [
//   http.post('*/api/v1/auth/social-login', async ({ request }) => {
//     ...기존 내용 그대로...
//   }),
// ];
