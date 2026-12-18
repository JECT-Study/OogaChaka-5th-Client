export type FamilyRole = 'PARENT' | 'CHILD';

export type UpdateMyProfileInput = {
  nickname: string;
  image?: File;
};

export type MyProfile = {
  userId: number;
  nickname: string;
  profileImageUrl: string | null;
  familyRole: FamilyRole | null;
};

export type PushPreference = {
  enabled: boolean;
};

export const NICKNAME_PATTERN = /^[A-Za-z0-9가-힣]{2,8}$/;

export const PROFILE_IMAGE_CONSTRAINTS = {
  MAX_BYTES: 5 * 1024 * 1024,
  ACCEPTED_MIME_TYPES: ['image/jpeg', 'image/png'] as const,
};
