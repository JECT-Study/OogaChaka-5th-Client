import { ONBOARDING_MESSAGES } from '@/constants/onboarding';
import type { FamilyInvitation } from '@/types/family/types';

export type ShareInviteResult = 'shared' | 'copied' | 'canceled' | 'failed';

export async function shareInvite({
  code,
  inviteUrl,
}: FamilyInvitation): Promise<ShareInviteResult> {
  const text = ONBOARDING_MESSAGES.invite.shareText(code);

  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({ title: ONBOARDING_MESSAGES.invite.shareTitle, text, url: inviteUrl });
      return 'shared';
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return 'canceled';
    }
  }

  try {
    await navigator.clipboard.writeText(`${text}\n${inviteUrl}`);
    return 'copied';
  } catch {
    return 'failed';
  }
}
