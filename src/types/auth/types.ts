export type SocialProvider = 'KAKAO' | 'NAVER' | 'GOOGLE';

export type UserRole = 'PARENT' | 'CHILD';

export type SocialLoginRequest = {
  provider: SocialProvider;
  code: string;
  state: string;
};

export type AuthUser = {
  userId: number;
  nickname: string;
  role: UserRole;
  isNewUser: boolean;
  familyConnected: boolean;
};

export type AuthSession = {
  accessToken: string;
  refreshToken: string;
  accessTokenExpiresIn: number;
  refreshTokenExpiresIn: number;
  user: AuthUser;
};

export type AuthApiErrorCode =
  | 'AUTH_TOKEN_EXPIRED'
  | 'AUTH_TOKEN_INVALID'
  | 'UNAUTHORIZED'
  | 'AUTH_SOCIAL_LOGIN_FAILED'
  | 'INVALID_SOCIAL_LOGIN_REQUEST';
