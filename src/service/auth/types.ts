import type { SocialProvider } from '@/types/auth/types';

export type { SocialProvider };

export type ApiEnvelope<T> = {
  code: string;
  message: string;
  data: T;
};

export type AuthTokens = {
  tokenType: string;
  accessToken: string;
  refreshToken: string;
  accessTokenExpiresIn: number;
  refreshTokenExpiresIn: number;
};

export type LoginResult = {
  userId: number;
  isNewUser: boolean;
  tokens: AuthTokens;
};

export type AuthorizeResult = {
  authorizationUrl: string;
  state: string;
};
