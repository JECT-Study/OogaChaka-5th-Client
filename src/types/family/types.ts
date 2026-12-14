export type FamilyRole = 'PARENT' | 'CHILD';

export interface FamilyMemberResponse {
  userId: number;
  nickname: string;
  profileImageUrl: string | null;
  familyRole: FamilyRole;
  connected: boolean;
}

export interface FamilyResponse {
  familyId: number;
  inviteCode: string | null;
  inviteCodeExpiresAt: string | null;
  members: FamilyMemberResponse[];
}
