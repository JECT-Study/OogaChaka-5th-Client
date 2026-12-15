import axios from 'axios';
import type { ProblemDetail } from '@/types/problem';

const FALLBACK_MESSAGE = '요청을 처리하지 못했어요. 잠시 후 다시 시도해 주세요.';
const NETWORK_MESSAGE = '네트워크 오류가 발생했어요. 연결 상태를 확인한 뒤 다시 시도해 주세요.';

export function parseProblemError(
  error: unknown,
  messages: Record<string, string>,
): { status?: number; code?: string; message: string } {
  if (axios.isAxiosError<ProblemDetail>(error)) {
    const problem = error.response?.data;
    const status = problem?.status ?? error.response?.status;
    const code = problem?.code;
    const message = (code && messages[code]) || problem?.detail || problem?.message || FALLBACK_MESSAGE;
    return { status, code, message };
  }
  return { message: NETWORK_MESSAGE };
}
