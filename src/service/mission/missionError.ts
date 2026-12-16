import axios from 'axios';
import type { MissionErrorResponse } from '@/types/mission/types';

const ERROR_MESSAGES: Record<string, string> = {
  INVALID_REQUEST: '입력값을 다시 확인해 주세요.',
  INVALID_SCHEDULE_TIME: '마감 날짜는 오늘 이후로 설정해 주세요.',
  FAMILY_NOT_FOUND: '연결된 가족 정보를 찾을 수 없어요.',
  MISSION_NOT_FOUND: '미션을 찾을 수 없어요.',
  MISSION_INVALID_STATUS: '현재 미션 상태에서는 처리할 수 없어요.',
  RESOURCE_NOT_FOUND: '요청한 정보를 찾을 수 없어요.',
  UNAUTHORIZED: '로그인이 필요해요. 다시 로그인해 주세요.',
  FORBIDDEN: '이 미션에 접근할 권한이 없어요.',
  INTERNAL_SERVER_ERROR: '서버에 일시적인 오류가 발생했어요. 잠시 후 다시 시도해 주세요.',
};

export function parseMissionError(error: unknown): {
  status?: number;
  code?: string;
  message: string;
} {
  if (axios.isAxiosError<MissionErrorResponse>(error)) {
    const body = error.response?.data;
    const status = body?.status ?? error.response?.status;
    const code = body?.code;
    const message =
      (code && ERROR_MESSAGES[code]) ||
      body?.message ||
      body?.detail ||
      '요청을 처리하지 못했어요. 잠시 후 다시 시도해 주세요.';
    return { status, code, message };
  }
  return {
    message: '네트워크 오류가 발생했어요. 연결 상태를 확인한 뒤 다시 시도해 주세요.',
  };
}
