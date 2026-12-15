import { useMutation } from '@tanstack/react-query';
import { snackbar } from '@/components';
import { FAMILY_ERROR_MESSAGES } from '@/constants/onboarding';
import { fetchApi } from '@/service/api';
import { toMultipart } from '@/service/multipart';
import { parseProblemError } from '@/service/problemError';
import { useOnboardingStore } from '@/store/onboardingStore';
import type { ChildProfile, CreateChildInput } from '@/types/family/types';

interface IUseCreateChildOptions {
  onSuccess?: (child: ChildProfile) => void;
}

export function useCreateChild(options?: IUseCreateChildOptions) {
  const setChild = useOnboardingStore((state) => state.setChild);
  const setInvitation = useOnboardingStore((state) => state.setInvitation);

  return useMutation({
    mutationFn: async ({ request, image }: CreateChildInput) => {
      const response = await fetchApi<{ data: ChildProfile }>('/api/v1/families/children', {
        method: 'POST',
        data: toMultipart({ nickname: request.nickname.trim() }, image),
      });
      return response.data.data;
    },
    onSuccess: (child) => {
      setChild(child);
      setInvitation(null);
      options?.onSuccess?.(child);
    },
    onError: (error) => {
      const { message } = parseProblemError(error, FAMILY_ERROR_MESSAGES);
      snackbar(message, { message: false, position: 'bottom-center' });
    },
  });
}
