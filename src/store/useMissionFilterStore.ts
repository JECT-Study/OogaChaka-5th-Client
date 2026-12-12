import dayjs, { type Dayjs } from 'dayjs';
import { create } from 'zustand';
import type {
  MissionRequestStatusFilter,
  MissionVerificationStatusFilter,
  ParentHomeMissionFilter,
} from '@/types/mission/types';

interface MissionFilterState {
  selectedDate: Dayjs;
  homeMissionFilter: ParentHomeMissionFilter;
  verifyStatusFilter: MissionVerificationStatusFilter;
  requestStatusFilter: MissionRequestStatusFilter;
  setSelectedDate: (date: Dayjs) => void;
  setHomeMissionFilter: (filter: ParentHomeMissionFilter) => void;
  setVerifyStatusFilter: (filter: MissionVerificationStatusFilter) => void;
  setRequestStatusFilter: (filter: MissionRequestStatusFilter) => void;
  resetFilters: () => void;
}

export const useMissionFilterStore = create<MissionFilterState>((set) => ({
  selectedDate: dayjs(),
  homeMissionFilter: 'ALL',
  verifyStatusFilter: 'ENDED',
  requestStatusFilter: 'PENDING',
  setSelectedDate: (selectedDate) => set({ selectedDate }),
  setHomeMissionFilter: (homeMissionFilter) => set({ homeMissionFilter }),
  setVerifyStatusFilter: (verifyStatusFilter) => set({ verifyStatusFilter }),
  setRequestStatusFilter: (requestStatusFilter) => set({ requestStatusFilter }),
  resetFilters: () =>
    set({
      selectedDate: dayjs(),
      homeMissionFilter: 'ALL',
      verifyStatusFilter: 'ENDED',
      requestStatusFilter: 'PENDING',
    }),
}));
