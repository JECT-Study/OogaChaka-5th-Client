import { useMutation, useQueryClient } from '@tanstack/react-query';
import { snackbar } from '@/components';
import { FAMILY_ERROR_MESSAGES } from '@/constants/onboarding';
import { fetchApi } from '@/service/api';
import { parseProblemError } from '@/service/problemError';
import { useOnboardingStore } from '@/store/onboardingStore';
import { familyKeys } from './familyKeys';

interface IUseCancelInvitationOptions {
  onSuccess?: () => void;
}

export function useCancelInvitation(options?: IUseCancelInvitationOptions) {
  const queryClient = useQueryClient();
  const setInvitation = useOnboardingStore((state) => state.setInvitation);

  return useMutation({
    mutationFn: async (invitationId: number) => {
      await fetchApi<void>(`/api/v1/families/invitations/${invitationId}`, { method: 'DELETE' });
      return invitationId;
    },
    onSuccess: (invitationId) => {
      queryClient.removeQueries({ queryKey: familyKeys.invitation(invitationId) });
      setInvitation(null);
      options?.onSuccess?.();
    },
    onError: (error) => {
      const { message } = parseProblemError(error, FAMILY_ERROR_MESSAGES);
      snackbar(message, { message: false, position: 'bottom-center' });
    },
  });
}
