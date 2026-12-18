import type { ChildHomeMission, ChildMissionStatus } from './types';

export type ChildMissionSort = 'LATEST' | 'DUE';

export interface ChildTodayMissionItem {
  missionId: number;
  title: string;
  points: number;
}

export interface ChildMissionBoard {
  today: {
    totalCount: number;
    completedCount: number;
    incompleteCount: number;
    items: ChildTodayMissionItem[];
  };
  missions: ChildHomeMission[];
}

export interface ChildVerification {
  photoUrl: string;
  verifiedAt: string;
  message: string;
}

export interface ChildMissionDetail {
  missionId: number;
  chatRoomId: number;
  title: string;
  description: string;
  points: number;
  dueDate: string;
  status: ChildMissionStatus;
  verification: ChildVerification | null;
  retryReason: string | null;
  canVerify: boolean;
  requested: boolean;
}

export interface ChildMissionRequestInput {
  title: string;
  points: number;
  dueDate: string;
  message: string;
}

export interface ChildVerificationInput {
  missionId: number;
  image: File | null;
  message: string;
}

export type ChildChatTab = 'IN_PROGRESS' | 'REQUEST' | 'ENDED';

export type ChildChatRoomStatus = 'WAITING' | 'NEEDS_FIX' | 'DONE' | 'FAILED' | 'REQUESTED';

export interface ChildChatRoom {
  chatRoomId: number;
  missionId: number;
  title: string;
  preview: string;
  status: ChildChatRoomStatus;
  updatedAt: string;
  unreadCount: number;
  thumbnailUrl: string | null;
}

export interface ChildChatRoomList {
  reviewCount: number;
  requestUnreadCount: number;
  rooms: ChildChatRoom[];
}

export type ChildChatMessage =
  | { id: number; type: 'TEXT'; sender: 'ME' | 'GUARDIAN'; text: string; sentAt: string }
  | { id: number; type: 'PHOTO'; sender: 'ME'; photoUrl: string; sentAt: string }
  | { id: number; type: 'NOTICE'; text: string; highlight?: string; sentAt: string }
  | {
      id: number;
      type: 'RETRY_REQUEST';
      reason: string;
      photoUrl: string | null;
      sentAt: string;
    }
  | { id: number; type: 'REWARD'; points: number; sentAt: string };

export interface ChildChatRoomDetail {
  chatRoomId: number;
  mission: Pick<ChildMissionDetail, 'missionId' | 'title' | 'description' | 'dueDate' | 'points'>;
  status: ChildChatRoomStatus;
  thumbnailUrl: string | null;
  messages: ChildChatMessage[];
}

export interface ChildSettings {
  nickname: string;
  profileImageUrl: string | null;
  loginProvider: 'KAKAO' | 'NAVER' | 'GOOGLE' | null;
  loginAccount: string | null;
  guardian: { name: string; relation: string; profileImageUrl: string | null };
}
