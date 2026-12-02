import { useMutation } from '@tanstack/react-query';
import { FAMILY_ERROR_MESSAGES } from '@/constants/onboarding';
import { fetchApi } from '@/service/api';
import { parseProblemError } from '@/service/problemError';
import { useSessionStore } from '@/store/sessionStore';
import type { AcceptInvitationRequest, AcceptInvitationResult } from '@/types/family/types';

interface IUseAcceptInvitationOptions {
  onSuccess?: (result: AcceptInvitationResult) => void;
  onError?: (message: string) => void;
}

export function useAcceptInvitation(options?: IUseAcceptInvitationOptions) {
  const setSession = useSessionStore((state) => state.setSession);

  return useMutation({
    mutationFn: async (request: AcceptInvitationRequest) => {
      const response = await fetchApi<{ data: AcceptInvitationResult }>(
        '/api/v1/families/invitations/accept',
        { method: 'POST', data: request },
      );
      return response.data.data;
    },
    onSuccess: (result) => {
      setSession(result);
      options?.onSuccess?.(result);
    },
    onError: (error) => {
      const { message } = parseProblemError(error, FAMILY_ERROR_MESSAGES);
      options?.onError?.(message);
    },
  });
}
