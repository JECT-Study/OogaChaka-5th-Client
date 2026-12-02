import { useMutation } from '@tanstack/react-query';
import { snackbar } from '@/components';
import { AUTH_ERROR_MESSAGES } from '@/constants/onboarding';
import { requestAuthorizationCode } from '@/lib/socialAuth';
import { fetchApi } from '@/service/api';
import { parseProblemError } from '@/service/problemError';
import { useSessionStore } from '@/store/sessionStore';
import type { AuthSession, SocialLoginRequest, SocialProvider } from '@/types/auth/types';

interface IUseSocialLoginOptions {
  onSuccess?: (session: AuthSession) => void;
}

export function useSocialLogin(options?: IUseSocialLoginOptions) {
  const setSession = useSessionStore((state) => state.setSession);

  return useMutation({
    mutationFn: async (provider: SocialProvider) => {
      const { code, state } = await requestAuthorizationCode(provider);
      const body: SocialLoginRequest = { provider, code, state };
      const response = await fetchApi<{ data: AuthSession }>('/api/v1/auth/social-login', {
        method: 'POST',
        data: body,
      });
      return response.data.data;
    },
    onSuccess: (session) => {
      setSession(session);
      options?.onSuccess?.(session);
    },
    onError: (error) => {
      const { message } = parseProblemError(error, AUTH_ERROR_MESSAGES);
      snackbar(message, { message: false, position: 'bottom-center' });
    },
  });
}
