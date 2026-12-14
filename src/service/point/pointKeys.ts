import type { PointHistoryParams } from '@/types/point/types';

export const pointKeys = {
  all: ['points'] as const,
  balance: ['points', 'balance'] as const,
  history: (params: PointHistoryParams = {}) => ['points', 'history', params] as const,
};
