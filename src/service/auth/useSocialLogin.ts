import { useMutation } from '@tanstack/react-query';
import { snackbar } from '@/components';
import { AUTH_ERROR_MESSAGES } from '@/constants/onboarding';
import { parseProblemError } from '@/service/problemError';
import type { SocialProvider } from '@/types/auth/types';
import { startSocialLogin } from './startSocialLogin';

export function useSocialLogin() {
  return useMutation({
    mutationFn: (provider: SocialProvider) => startSocialLogin(provider),
    onError: (error) => {
      const { message } = parseProblemError(error, AUTH_ERROR_MESSAGES);
      snackbar(message, { message: false, position: 'bottom-center' });
    },
  });
}
