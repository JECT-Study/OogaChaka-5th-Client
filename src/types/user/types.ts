export type UpdateMyProfileRequest = {
  nickname: string;
  termsAgreed: boolean;
  marketingAgreed: boolean;
};

export type UpdateMyProfileInput = {
  request: UpdateMyProfileRequest;
  image?: File;
};

export type MyProfile = {
  userId: number;
  nickname: string;
  profileImageUrl: string | null;
  marketingAgreed: boolean;
};

export const NICKNAME_PATTERN = /^[A-Za-z0-9가-힣]{2,8}$/;

export const PROFILE_IMAGE_CONSTRAINTS = {
  MAX_BYTES: 5 * 1024 * 1024,
  ACCEPTED_MIME_TYPES: ['image/jpeg', 'image/png', 'image/webp'] as const,
};

export type FamilyRoleType = 'PARENT' | 'CHILD';

/** GET /api/v1/users/me 응답. 가족이 없으면 familyRole은 null이다. */
export type UserProfile = {
  userId: number;
  nickname: string;
  profileImageUrl: string | null;
  familyRole: FamilyRoleType | null;
};

/** PATCH /api/v1/users/me 입력. image가 있으면 multipart, 없으면 JSON으로 보낸다. */
export type UpdateMyAccountProfileInput = {
  nickname: string;
  image?: File;
};

/** GET·PUT /api/v1/users/me/push-preference */
export type PushPreference = {
  enabled: boolean;
};
