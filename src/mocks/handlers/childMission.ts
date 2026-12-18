import { http, HttpResponse } from 'msw';
import { hasBearerToken, problemResponse } from '../utils';

function unauthorized(pathname: string) {
  return problemResponse(pathname, 401, 'UNAUTHORIZED', 'Unauthorized', '액세스 토큰이 없음');
}

export const missionCompletionHandlers = [
  http.post('*/api/v1/missions/:missionId/completion-requests', async ({ request }) => {
    const { pathname } = new URL(request.url);
    if (!hasBearerToken(request)) return unauthorized(pathname);
    const form = await request.formData();
    if (!(form.get('file') instanceof File)) {
      return problemResponse(pathname, 400, 'INVALID_REQUEST', 'Bad Request', '파일 누락');
    }
    return HttpResponse.json({ code: 'OK', message: 'OK', data: null });
  }),
];

export const childMissionHandlers = [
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
