import { useMutation, useQueryClient } from '@tanstack/react-query';
import { snackbar } from '@/components';
import { FAMILY_ERROR_MESSAGES } from '@/constants/onboarding';
import { fetchApi } from '@/service/api';
import { parseProblemError } from '@/service/problemError';
import { useOnboardingStore } from '@/store/onboardingStore';
import type { CreateInvitationRequest, FamilyInvitation } from '@/types/family/types';
import { familyKeys } from './familyKeys';

interface IUseCreateInvitationOptions {
  onSuccess?: (invitation: FamilyInvitation) => void;
}

export function useCreateInvitation(options?: IUseCreateInvitationOptions) {
  const queryClient = useQueryClient();
  const setInvitation = useOnboardingStore((state) => state.setInvitation);

  return useMutation({
    mutationFn: async (request: CreateInvitationRequest) => {
      const response = await fetchApi<{ data: FamilyInvitation }>('/api/v1/families/invitations', {
        method: 'POST',
        data: request,
      });
      return response.data.data;
    },
    onSuccess: (invitation) => {
      queryClient.setQueryData(familyKeys.invitation(invitation.invitationId), invitation);
      setInvitation(invitation);
      options?.onSuccess?.(invitation);
    },
    onError: (error) => {
      const { message } = parseProblemError(error, FAMILY_ERROR_MESSAGES);
      snackbar(message, { message: false, position: 'bottom-center' });
    },
  });
}
