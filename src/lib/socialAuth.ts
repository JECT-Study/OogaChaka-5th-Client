import type { SocialProvider } from '@/types/auth/types';

export type AuthorizationResult = {
  code: string;
  state: string;
};

// 소셜 로그인 실연동(authorize → App Links 콜백) 전까지는 MSW가 받는 개발용 인가 코드를 돌려준다.
export async function requestAuthorizationCode(
  provider: SocialProvider,
): Promise<AuthorizationResult> {
  return {
    code: `dev-${provider.toLowerCase()}-code`,
    state: crypto.randomUUID(),
  };
}
