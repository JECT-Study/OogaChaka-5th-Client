import { HttpResponse } from 'msw';

export function problemResponse(
  pathname: string,
  status: number,
  code: string,
  title: string,
  detail: string,
) {
  return HttpResponse.json(
    { type: 'about:blank', title, status, detail, instance: pathname, code },
    { status, headers: { 'Content-Type': 'application/problem+json' } },
  );
}

export function hasBearerToken(request: Request) {
  return /^Bearer\s+\S+$/.test(request.headers.get('Authorization') ?? '');
}

export async function readJsonBody<T>(request: Request): Promise<Partial<T> | null> {
  try {
    return (await request.json()) as Partial<T>;
  } catch {
    return null;
  }
}

export const ACCESS_TOKEN_TTL_SECONDS = 30 * 60;
export const REFRESH_TOKEN_TTL_SECONDS = 14 * 24 * 60 * 60;

export function issueTokens(userId: number) {
  const issuedAt = Date.now();
  return {
    accessToken: `mock-access-${userId}-${issuedAt}`,
    refreshToken: `mock-refresh-${userId}-${issuedAt}`,
    accessTokenExpiresIn: ACCESS_TOKEN_TTL_SECONDS,
    refreshTokenExpiresIn: REFRESH_TOKEN_TTL_SECONDS,
  };
}

export async function readJsonPart<T>(
  entry: FormDataEntryValue | null,
): Promise<Partial<T> | null> {
  if (!entry) return null;
  try {
    const raw = typeof entry === 'string' ? entry : await entry.text();
    return JSON.parse(raw) as Partial<T>;
  } catch {
    return null;
  }
}

const IMAGE_MAX_BYTES = 5 * 1024 * 1024;
const IMAGE_ACCEPTED_TYPES: readonly string[] = ['image/jpeg', 'image/png', 'image/webp'];

// 선택 이미지 파트 검사: 없으면 null, 형식이 틀리면 problem 응답을 돌려준다.
export function validateOptionalImage(pathname: string, image: FormDataEntryValue | null) {
  if (image === null) return null;
  if (!(image instanceof File) || image.size === 0) {
    return problemResponse(pathname, 400, 'INVALID_IMAGE', 'Bad Request', '유효한 이미지가 아님');
  }
  if (image.size > IMAGE_MAX_BYTES) {
    return problemResponse(
      pathname,
      413,
      'IMAGE_TOO_LARGE',
      'Payload Too Large',
      '5 MiB 업로드 상한을 초과함',
    );
  }
  if (!IMAGE_ACCEPTED_TYPES.includes(image.type)) {
    return problemResponse(
      pathname,
      415,
      'UNSUPPORTED_MEDIA_TYPE',
      'Unsupported Media Type',
      '이미지 형식이 지원되지 않음',
    );
  }
  return null;
}

export async function fileToDataUrl(file: File): Promise<string> {
  const bytes = new Uint8Array(await file.arrayBuffer());
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i += 1) binary += String.fromCharCode(bytes[i]);
  return `data:${file.type};base64,${btoa(binary)}`;
}

export const NICKNAME_PATTERN = /^[A-Za-z0-9가-힣]{2,8}$/;
