import type { AuthSession } from '@/types/auth/types';

export type InvitationStatus = 'PENDING' | 'ACCEPTED' | 'EXPIRED' | 'CANCELED';

export type ChildProfile = {
  childId: number;
  nickname: string;
  profileImageUrl: string | null;
  createdAt: string;
};

export type ChildProfileRequest = {
  nickname: string;
};

export type CreateChildInput = {
  request: ChildProfileRequest;
  image?: File;
};

export type UpdateChildInput = {
  childId: number;
  request: Partial<ChildProfileRequest>;
  image?: File;
};

export type FamilyInvitation = {
  invitationId: number;
  childId: number | null;
  code: string;
  inviteUrl: string;
  status: InvitationStatus;
  expiresAt: string;
  acceptedAt: string | null;
  childNickname: string | null;
};

export type CreateInvitationRequest = {
  childId: number;
};

export type AcceptInvitationRequest = {
  code: string;
};

export type AcceptInvitationResult = AuthSession & {
  familyId: number;
};

export type FamilyApiErrorCode =
  | 'INVALID_INVITE_CODE'
  | 'INVALID_INVITATION_ID'
  | 'INVALID_CHILD_ID'
  | 'INVALID_NICKNAME'
  | 'CHILD_NOT_FOUND'
  | 'INVITATION_NOT_FOUND'
  | 'INVITATION_EXPIRED'
  | 'INVITATION_ALREADY_USED'
  | 'UNAUTHORIZED';

export const INVITE_CODE_LENGTH = 6;
