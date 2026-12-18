import axios from 'axios';

/** GET /families/me 가 속한 가족이 없어서 404 FAMILY_NOT_FOUND를 돌려준 경우 */
export function isFamilyNotFound(error: unknown): boolean {
  return axios.isAxiosError(error) && error.response?.status === 404;
}
