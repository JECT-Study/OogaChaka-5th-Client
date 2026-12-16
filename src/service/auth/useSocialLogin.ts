import { useMutation } from '@tanstack/react-query';
import { snackbar } from '@/components';
import { LOGIN_FAILED_MESSAGE } from '@/constants/onboarding';
import type { SocialProvider } from '@/types/auth/types';
import { startSocialLogin } from './startSocialLogin';

export function useSocialLogin() {
  return useMutation({
    mutationFn: (provider: SocialProvider) => startSocialLogin(provider),
    onError: () => {
      snackbar(LOGIN_FAILED_MESSAGE, { message: false, position: 'bottom-center' });
    },
  });
}
