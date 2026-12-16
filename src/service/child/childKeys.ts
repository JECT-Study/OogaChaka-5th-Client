import type { ChildMissionFilter } from '@/types/child/types';

export const childKeys = {
  all: ['child'] as const,
  home: (filter: ChildMissionFilter) => [...childKeys.all, 'home', filter] as const,
  character: () => [...childKeys.all, 'character'] as const,
  missions: (date: string, sort: string) => [...childKeys.all, 'missions', date, sort] as const,
  mission: (missionId: number | null) => [...childKeys.all, 'mission', missionId] as const,
};
