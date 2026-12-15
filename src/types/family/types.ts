import type { LoginResult } from '@/service/auth/types';

export type FamilyRole = 'PARENT' | 'CHILD';

export type FamilyMember = {
  userId: number;
  nickname: string;
  profileImageUrl: string | null;
  familyRole: FamilyRole;
  connected: boolean;
};

export type Family = {
  familyId: number;
  inviteCode: string | null;
  inviteCodeExpiresAt: string | null;
  members: FamilyMember[];
};

export type InviteCode = {
  inviteCode: string;
  inviteCodeExpiresAt: string;
};

export type CreateFamilyInput = {
  childNickname: string;
  image?: File;
};

export type JoinFamilyRequest = {
  inviteCode: string;
};

export type JoinFamilyResult = LoginResult;

export type FamilyApiErrorCode =
  | 'INVALID_REQUEST'
  | 'FORBIDDEN'
  | 'FAMILY_NOT_FOUND'
  | 'FAMILY_INVITE_CODE_NOT_FOUND'
  | 'UNAUTHORIZED';

export const INVITE_CODE_LENGTH = 6;
