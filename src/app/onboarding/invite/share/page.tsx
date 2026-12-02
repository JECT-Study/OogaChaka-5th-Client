'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Button, CopyIcon, LinkIcon, snackbar } from '@/components';
import Avatar from '@/components/common/avatar/Avatar';
import {
  BottomActionBar,
  ChildNameEditor,
  CodeDisplay,
  OnboardingHeader,
  OnboardingHeading,
} from '@/components/onboarding';
import { ONBOARDING_MESSAGES, ONBOARDING_PROGRESS, ROUTES } from '@/constants';
import { useImagePicker } from '@/hook/useImagePicker';
import { useRequireRole } from '@/hook/useRequireRole';
import { shareInvite } from '@/lib/shareInvite';
import { useCreateInvitation, useUpdateChild } from '@/service/family';
import { useOnboardingStore } from '@/store/onboardingStore';
import { INVITE_CODE_LENGTH } from '@/types/family/types';

const { inviteShare, invite } = ONBOARDING_MESSAGES;

const CHANGE_PHOTO_STYLE = {
  '--button-bg': 'var(--color-neutral-5)',
  '--button-text': 'var(--color-label-neutral)',
  '--button-pressed-bg': 'var(--color-neutral-10)',
  '--button-focused-bg': 'var(--color-neutral-10)',
  '--button-pressed-text': 'var(--color-label-normal)',
  '--button-focused-text': 'var(--color-label-normal)',
} as CSSProperties;

function useExpired(expiresAt: string | undefined) {
  const [expiredAt, setExpiredAt] = useState<string | null>(null);

  useEffect(() => {
    if (!expiresAt) return;
    const timer = window.setTimeout(
      () => setExpiredAt(expiresAt),
      Math.max(Date.parse(expiresAt) - Date.now(), 0),
    );
    return () => window.clearTimeout(timer);
  }, [expiresAt]);

  return expiresAt !== undefined && expiredAt === expiresAt;
}

export default function InviteSharePage() {
  const router = useRouter();
  const allowed = useRequireRole('parent');
  const child = useOnboardingStore((state) => state.child);
  const invitation = useOnboardingStore((state) => state.invitation);
  const requestedChildIdRef = useRef<number | null>(null);

  const createInvitation = useCreateInvitation();
  const updateChild = useUpdateChild({
    onSuccess: () =>
      snackbar(inviteShare.profileUpdated, { message: true, position: 'bottom-center' }),
  });
  const { previewUrl, open, inputProps } = useImagePicker((image) => {
    if (child) updateChild.mutate({ childId: child.childId, request: {}, image });
  });

  const childId = child?.childId ?? null;
  const currentInvitation = invitation && invitation.childId === childId ? invitation : null;
  const expired = useExpired(currentInvitation?.expiresAt);
  const { mutate: issueInvitation } = createInvitation;

  useEffect(() => {
    if (allowed && childId === null) router.replace(ROUTES.onboarding.childProfile);
  }, [allowed, childId, router]);

  useEffect(() => {
    if (!allowed || childId === null || currentInvitation) return;
    if (requestedChildIdRef.current === childId) return;
    requestedChildIdRef.current = childId;
    issueInvitation({ childId });
  }, [allowed, childId, currentInvitation, issueInvitation]);

  if (!allowed || !child) return null;

  const code = currentInvitation?.code ?? '';
  const busy = createInvitation.isPending;

  function regenerate() {
    if (!child) return;
    createInvitation.mutate(
      { childId: child.childId },
      {
        onSuccess: () =>
          snackbar(inviteShare.regenerated, { message: true, position: 'bottom-center' }),
      },
    );
  }

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      snackbar(inviteShare.copied, { message: true, position: 'bottom-center' });
    } catch {
      snackbar(inviteShare.copyFailed, { message: false, position: 'bottom-center' });
    }
  }

  async function share() {
    if (!currentInvitation) return;
    const result = await shareInvite(currentInvitation);
    if (result === 'canceled') return;
    if (result === 'copied') snackbar(invite.copied, { message: true, position: 'bottom-center' });
    if (result === 'failed') {
      snackbar(invite.shareText(currentInvitation.code), {
        message: true,
        position: 'bottom-center',
      });
    }
    router.push(ROUTES.onboarding.invite);
  }

  const notice = busy
    ? inviteShare.issuing
    : expired
      ? inviteShare.expired
      : inviteShare.expiryNotice;

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <OnboardingHeader progress={ONBOARDING_PROGRESS.inviteShare} />

      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto pt-8 pb-10">
        <OnboardingHeading title={inviteShare.title} align="left" />

        <section className="mt-6 flex flex-col items-center gap-4">
          <ChildNameEditor
            nickname={child.nickname}
            disabled={updateChild.isPending}
            onSubmit={(nickname) =>
              updateChild.mutate({ childId: child.childId, request: { nickname } })
            }
          />
          <div className="flex flex-col items-center gap-3">
            <Avatar
              width={76}
              height={76}
              src={previewUrl ?? child.profileImageUrl ?? undefined}
              alt={child.nickname}
            />
            <Button
              size="small"
              variant="neutral"
              width={128}
              className="text-label-1-reading! font-medium! tracking-[0.028px]!"
              style={CHANGE_PHOTO_STYLE}
              disabled={updateChild.isPending}
              onClick={open}
            >
              {inviteShare.changePhoto}
            </Button>
            <input {...inputProps} />
          </div>
        </section>

        <div className="flex flex-1 items-end pt-10">
          <section className="bg-primary-subtle flex w-full flex-col items-center gap-5 rounded-md p-4">
            <div className="flex w-full flex-col items-center gap-4">
              <p className="text-headline-1-normal text-primary-strong flex items-center gap-1.5 tracking-[-0.0072px]">
                <LinkIcon size={20} color="var(--color-periwinkle-400)" aria-hidden />
                {inviteShare.codeLabel}
              </p>
              <div className="flex items-center gap-2">
                <CodeDisplay
                  code={code}
                  length={INVITE_CODE_LENGTH}
                  ariaLabel={inviteShare.codeAriaLabel(code)}
                />
                <button
                  type="button"
                  aria-label={inviteShare.copyAriaLabel}
                  disabled={!code || expired}
                  onClick={() => void copyCode()}
                  className="flex h-15 w-10 items-center justify-center rounded-md disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <CopyIcon size={24} color="var(--color-label-neutral)" aria-hidden />
                </button>
              </div>
            </div>
            <p
              role={expired ? 'alert' : undefined}
              className={`text-label-2 text-center [font-feature-settings:'ss10'] tracking-[0.0325px] ${
                expired ? 'text-status-foreground-danger' : 'text-neutral-60'
              }`}
            >
              {notice}
            </p>
          </section>
        </div>
      </div>

      <BottomActionBar
        disabled={!currentInvitation || expired || busy}
        onClick={() => void share()}
        secondaryAction={{
          label: inviteShare.regenerate,
          onClick: regenerate,
          disabled: busy,
        }}
      >
        {inviteShare.share}
      </BottomActionBar>
    </div>
  );
}
