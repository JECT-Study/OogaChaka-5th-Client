export const userKeys = {
  all: ['user'] as const,
  me: ['user', 'me'] as const,
  pushPreference: ['user', 'me', 'push-preference'] as const,
};
