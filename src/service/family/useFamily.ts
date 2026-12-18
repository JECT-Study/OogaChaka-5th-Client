import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { snackbar } from '@/components';
import { FAMILY_ERROR_MESSAGES } from '@/constants/onboarding';
import { tokenStore } from '@/service/auth/tokenStore';
import { parseProblemError } from '@/service/problemError';
import { useOnboardingStore } from '@/store/onboardingStore';
import { useSessionStore } from '@/store/sessionStore';
import type { Family, JoinFamilyResult } from '@/types/family/types';
import { familyKeys } from './familyKeys';
import { createFamily, getMyFamily, joinFamily, refreshInviteCode } from './familyApi';

function errorMessage(error: unknown) {
  if (axios.isAxiosError(error) && error.response?.status === 409) {
    return FAMILY_ERROR_MESSAGES.ALREADY_IN_FAMILY;
  }
  return parseProblemError(error, FAMILY_ERROR_MESSAGES).message;
}

function toast(error: unknown) {
  snackbar(errorMessage(error), { message: false, position: 'bottom-center' });
}

export function useGetMyFamily(enabled = true) {
  return useQuery({
    queryKey: familyKeys.me,
    queryFn: getMyFamily,
    enabled,
    retry: false,
  });
}

export function useCreateFamily(options?: { onSuccess?: (family: Family) => void }) {
  const queryClient = useQueryClient();
  const setInvite = useOnboardingStore((state) => state.setInvite);

  return useMutation({
    mutationFn: createFamily,
    onSuccess: (family) => {
      queryClient.setQueryData(familyKeys.me, family);
      setInvite(
        family.inviteCode && family.inviteCodeExpiresAt
          ? { inviteCode: family.inviteCode, inviteCodeExpiresAt: family.inviteCodeExpiresAt }
          : null,
      );
      options?.onSuccess?.(family);
    },
    onError: toast,
  });
}

export function useRefreshInviteCode() {
  const queryClient = useQueryClient();
  const setInvite = useOnboardingStore((state) => state.setInvite);

  return useMutation({
    mutationFn: refreshInviteCode,
    onSuccess: (invite) => {
      setInvite(invite);
      const prev = queryClient.getQueryData<Family>(familyKeys.me);
      if (prev) {
        queryClient.setQueryData<Family>(familyKeys.me, { ...prev, ...invite });
      } else {
        void queryClient.invalidateQueries({ queryKey: familyKeys.me });
      }
    },
    onError: toast,
  });
}

export function useJoinFamily(options?: {
  onSuccess?: (result: JoinFamilyResult) => void;
  onError?: (message: string, code?: string) => void;
}) {
  const setSession = useSessionStore((state) => state.setSession);

  return useMutation({
    mutationFn: joinFamily,
    onSuccess: (result) => {
      tokenStore.set(result.tokens);
      const { accessToken, refreshToken, accessTokenExpiresIn, refreshTokenExpiresIn } =
        result.tokens;
      setSession({
        accessToken,
        refreshToken,
        accessTokenExpiresIn,
        refreshTokenExpiresIn,
        user: {
          userId: result.userId,
          nickname: '',
          role: 'CHILD',
          isNewUser: result.isNewUser,
          familyConnected: true,
        },
      });
      options?.onSuccess?.(result);
    },
    onError: (error) => {
      const { code } = parseProblemError(error, FAMILY_ERROR_MESSAGES);
      options?.onError?.(errorMessage(error), code);
    },
  });
}
