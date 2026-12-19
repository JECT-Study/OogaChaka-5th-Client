'use client';

import dayjs from 'dayjs';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useState, type FormEvent } from 'react';
import { Empty, RequiredSectionTitle, snackbar } from '@/components';
import { ResultModal, StackHeader } from '@/components/child';
import MissionPhotoField from '@/components/child/MissionPhotoField';
import VerificationSummary from '@/components/child/VerificationSummary';
import TextArea from '@/components/common/text/TextArea';
import { BottomActionBar } from '@/components/onboarding';
import { CHILD_MISSION_DETAIL_MESSAGES, CHILD_VERIFY_MESSAGES as M, ROUTES } from '@/constants';
import { useObjectUrl } from '@/hook/useObjectUrl';
import { useProtectedImageUrl } from '@/hook/useProtectedImageUrl';
import { parseProblemError } from '@/service/problemError';
import { useRequireRole } from '@/hook/useRequireRole';
import { useGetMissionDetail, useSubmitVerification } from '@/service/child';
import type { ChildMissionDetail } from '@/types/child/mission';

// 서버에 인증 수정 API가 없어 수정 화면으로 들어가는 길을 막아 둔다. API가 생기면 true로 바꾼다.
const VERIFICATION_EDIT_SUPPORTED: boolean = false;

const formatDate = (value: string) => dayjs(value).format('YY.MM.DD');

function VerificationView({ mission }: { mission: ChildMissionDetail }) {
  const router = useRouter();
  const verification = mission.verification;
  const photo = useProtectedImageUrl(verification?.photoUrl);
  if (!verification) return null;

  return (
    <>
      <div className="-mx-5 flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-5 pt-5 pb-14">
        <VerificationSummary title={mission.title} points={mission.points} />
        <section className="flex flex-col gap-3">
          <RequiredSectionTitle title={M.photoLabel} required={false} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photo ?? undefined}
            alt={M.photoLabel}
            className="aspect-[335/315] w-full rounded-[16px] object-cover"
          />
        </section>
        <section className="flex flex-col gap-2">
          <RequiredSectionTitle title={M.dateLabel} required={false} />
          <p className="text-body-1-reading text-label-neutral">
            {formatDate(verification.verifiedAt)}
          </p>
        </section>
        {verification.message && (
          <section className="flex flex-col gap-2">
            <RequiredSectionTitle title={M.messageLabel} required={false} />
            <p className="text-body-1-reading text-label-neutral whitespace-pre-line">
              {verification.message}
            </p>
          </section>
        )}
      </div>
      {VERIFICATION_EDIT_SUPPORTED && mission.status === 'PENDING_APPROVAL' && (
        <BottomActionBar
          onClick={() => router.push(ROUTES.child.missionVerify(mission.missionId, true))}
        >
          {M.edit}
        </BottomActionBar>
      )}
    </>
  );
}

function VerificationForm({
  mission,
  mode,
}: {
  mission: ChildMissionDetail;
  mode: 'create' | 'edit';
}) {
  const router = useRouter();
  const submit = useSubmitVerification(mode);
  const [file, setFile] = useState<File | null>(null);
  const capturedPhoto = useObjectUrl(file);
  const [message, setMessage] = useState(
    mode === 'edit' ? (mission.verification?.message ?? '') : '',
  );
  const [done, setDone] = useState(false);
  const existingPhoto = useProtectedImageUrl(
    mode === 'edit' ? (mission.verification?.photoUrl ?? null) : null,
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!file && !existingPhoto) {
      snackbar(M.requiredMissing, { message: false, position: 'bottom-center' });
      return;
    }
    submit.mutate(
      { missionId: mission.missionId, image: file, message },
      {
        onSuccess: () => setDone(true),
        onError: (error) => {
          const { status, code } = parseProblemError(error, {});
          console.error('[mission verification]', status, code, error);
          snackbar(
            status ? `${M.uploadFailed} (${status}${code ? ` ${code}` : ''})` : M.uploadFailed,
            {
              message: false,
              position: 'bottom-center',
            },
          );
        },
      },
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
      <div className="-mx-5 flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-5 pt-5 pb-14">
        <section className="flex flex-col gap-2">
          <h2 className="text-headline-1-normal text-label-normal">
            {mode === 'edit' ? M.editTitle : M.createTitle}
          </h2>
          <p className="text-label-1-reading text-label-alternative">
            {mode === 'edit' ? M.editDescription : M.createDescription}
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <RequiredSectionTitle title={M.photoLabel} required />
          <MissionPhotoField
            file={file}
            fallbackUrl={existingPhoto}
            disabled={submit.isPending}
            onChange={setFile}
          />
        </section>

        <section className="flex flex-col gap-2">
          <RequiredSectionTitle title={M.dateLabel} required={false} />
          <p className="text-body-1-reading text-label-neutral">
            {formatDate(mission.verification?.verifiedAt ?? dayjs().format('YYYY-MM-DD'))}
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <RequiredSectionTitle title={M.messageLabel} required={false} />
          <TextArea
            id="child-verify-message"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder={M.messagePlaceholder}
            maxLength={M.messageMaxLength}
            height={112}
            helperText={M.messageHelper}
          />
        </section>
      </div>

      <BottomActionBar type="submit" disabled={submit.isPending}>
        {mode === 'edit' ? M.save : M.submit}
      </BottomActionBar>

      <ResultModal
        open={done}
        title={M.doneTitle}
        description={M.doneDescription}
        actionLabel={M.doneAction}
        appearance="filled"
        imageSrc={capturedPhoto ?? existingPhoto}
        onAction={() => router.replace(ROUTES.child.missionChat(mission.chatRoomId))}
        onClose={() => router.replace(ROUTES.child.mission)}
      />
    </form>
  );
}

function VerifyContent() {
  const allowed = useRequireRole('child');
  const params = useSearchParams();
  const raw = Number(params.get('missionId'));
  const missionId = Number.isSafeInteger(raw) && raw > 0 ? raw : null;
  const editRequested = VERIFICATION_EDIT_SUPPORTED && params.get('mode') === 'edit';
  const { data, isError } = useGetMissionDetail(missionId);
  const [creating, setCreating] = useState(false);
  if (data?.canVerify && !creating) setCreating(true);

  if (!allowed) return null;

  let body = null;
  if (missionId === null || (isError && !data)) {
    body = (
      <div className="-mx-5 flex flex-1 items-center">
        <Empty title={CHILD_MISSION_DETAIL_MESSAGES.notFound} />
      </div>
    );
  } else if (data) {
    if (creating) {
      body = <VerificationForm mission={data} mode="create" />;
    } else if (data.verification && editRequested && data.status === 'PENDING_APPROVAL') {
      body = <VerificationForm mission={data} mode="edit" />;
    } else if (data.verification) {
      body = <VerificationView mission={data} />;
    } else {
      body = (
        <div className="-mx-5 flex flex-1 items-center">
          <Empty title={CHILD_MISSION_DETAIL_MESSAGES.notFound} />
        </div>
      );
    }
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col [font-feature-settings:'ss10']">
      <StackHeader title={M.pageTitle} />
      {body}
    </div>
  );
}

export default function ChildMissionVerifyPage() {
  return (
    <Suspense fallback={null}>
      <VerifyContent />
    </Suspense>
  );
}
