import { api } from '@/service/api';
import type { ApiEnvelope } from '@/service/auth/types';
import type {
  CreateFamilyInput,
  Family,
  InviteCode,
  JoinFamilyRequest,
  JoinFamilyResult,
} from '@/types/family/types';
import { toUploadImage } from '@/lib/toUploadImage';

const PREFIX = '/api/v1/families';
const DEFAULT_CHILD_IMAGE = '/images/character/character-01-still.png';

async function loadDefaultImage() {
  const response = await fetch(DEFAULT_CHILD_IMAGE);
  const blob = await response.blob();
  return new File([blob], 'child-default.png', { type: 'image/png' });
}

export async function createFamily({ childNickname, image }: CreateFamilyInput) {
  const body = new FormData();
  body.append(
    'request',
    new Blob([JSON.stringify({ childNickname: childNickname.trim() })], {
      type: 'application/json',
    }),
  );
  body.append('file', await toUploadImage(image ?? (await loadDefaultImage())));
  const { data } = await api.post<ApiEnvelope<Family>>(PREFIX, body);
  return data.data;
}

export async function refreshInviteCode() {
  const { data } = await api.post<ApiEnvelope<InviteCode>>(`${PREFIX}/me/invite-code`);
  return data.data;
}

export async function joinFamily(request: JoinFamilyRequest) {
  const { data } = await api.post<ApiEnvelope<JoinFamilyResult>>(`${PREFIX}/join`, {
    inviteCode: request.inviteCode.trim().toUpperCase(),
  });
  return data.data;
}

export async function getMyFamily() {
  const { data } = await api.get<ApiEnvelope<Family>>(`${PREFIX}/me`);
  return data.data;
}
