import { useMutation } from '@tanstack/react-query';
import { snackbar } from '@/components';
import { FAMILY_ERROR_MESSAGES } from '@/constants/onboarding';
import { fetchApi } from '@/service/api';
import { toMultipart } from '@/service/multipart';
import { parseProblemError } from '@/service/problemError';
import { useOnboardingStore } from '@/store/onboardingStore';
import type { ChildProfile, UpdateChildInput } from '@/types/family/types';

interface IUseUpdateChildOptions {
  onSuccess?: (child: ChildProfile) => void;
}

export function useUpdateChild(options?: IUseUpdateChildOptions) {
  const setChild = useOnboardingStore((state) => state.setChild);

  return useMutation({
    mutationFn: async ({ childId, request, image }: UpdateChildInput) => {
      const normalized =
        request.nickname !== undefined ? { nickname: request.nickname.trim() } : {};
      const response = await fetchApi<{ data: ChildProfile }>(
        `/api/v1/families/children/${childId}`,
        { method: 'PATCH', data: toMultipart(normalized, image) },
      );
      return response.data.data;
    },
    onSuccess: (child) => {
      setChild(child);
      options?.onSuccess?.(child);
    },
    onError: (error) => {
      const { message } = parseProblemError(error, FAMILY_ERROR_MESSAGES);
      snackbar(message, { message: false, position: 'bottom-center' });
    },
  });
}
