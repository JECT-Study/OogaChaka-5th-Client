'use client';

import dayjs, { type Dayjs } from 'dayjs';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { cx, RequiredSectionTitle, snackbar } from '@/components';
import { ResultModal, StackHeader } from '@/components/child';
import Input from '@/components/common/text/Input';
import TextArea from '@/components/common/text/TextArea';
import CloseCircle from '@/components/Icon/input/Close';
import { BottomActionBar } from '@/components/onboarding';
import { CHILD_MISSION_REQUEST_MESSAGES as M, ROUTES } from '@/constants';
import { useRequireRole } from '@/hook/useRequireRole';
import { useGetChildHome, useRequestMission } from '@/service/child';
import { useOverlayStore } from '@/store/useOverlayStore';

export default function ChildMissionRequestPage() {
  const router = useRouter();
  const allowed = useRequireRole('child');
  const { openOverlay } = useOverlayStore();
  const { data: home } = useGetChildHome('ACTIVE');
  const requestMission = useRequestMission();
  const [title, setTitle] = useState('');
  const [points, setPoints] = useState('');
  const [dueDate, setDueDate] = useState<Dayjs | null>(null);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [sentRoomId, setSentRoomId] = useState<number | null>(null);

  if (!allowed) return null;

  const pointsValid = /^\d+$/.test(points) && Number(points) > 0;
  const titleInvalid = submitted && title.trim().length === 0;
  const pointsInvalid = submitted && !pointsValid;
  const dueInvalid = submitted && !dueDate;

  function openDatePicker() {
    openOverlay({
      type: 'date-picker',
      initialDate: dueDate ?? dayjs(),
      minDate: dayjs().startOf('day'),
      onSelectDay: setDueDate,
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    if (!title.trim() || !pointsValid || !dueDate) {
      snackbar(M.requiredMissing, { message: false, position: 'bottom-center' });
      return;
    }
    requestMission.mutate(
      {
        title: title.trim(),
        points: Number(points),
        dueDate: dueDate.format('YYYY-MM-DD'),
        message: message.trim(),
      },
      {
        onSuccess: ({ chatRoomId }) => setSentRoomId(chatRoomId),
        onError: () => snackbar(M.submitFailed, { message: false, position: 'bottom-center' }),
      },
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col [font-feature-settings:'ss10']">
      <StackHeader title={M.pageTitle} />

      <div className="-mx-5 flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-5 pt-5 pb-14">
        <section className="flex flex-col gap-2">
          <h2 className="text-headline-1-normal text-label-normal">{M.title}</h2>
          <p className="text-label-1-reading text-label-alternative">
            <strong className="font-bold">{home?.growth.nickname ?? ''}</strong> {M.descriptionSuffix}
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <RequiredSectionTitle title={M.fields.title.label} required />
          <Input
            id="child-request-title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            onClear={() => setTitle('')}
            placeholder={M.fields.title.placeholder}
            status={titleInvalid ? 'negative' : 'normal'}
            helperText={M.fields.title.helperText}
          />
        </section>

        <section className="flex flex-col gap-3">
          <RequiredSectionTitle title={M.fields.points.label} required />
          <Input
            id="child-request-points"
            inputMode="numeric"
            value={points}
            onChange={(event) => setPoints(event.target.value.replace(/[^\d]/g, ''))}
            onClear={() => setPoints('')}
            placeholder={M.fields.points.placeholder}
            status={pointsInvalid ? 'negative' : 'normal'}
            helperText={M.fields.points.helperText}
          />
        </section>

        <section className="flex flex-col gap-3">
          <RequiredSectionTitle title={M.fields.dueDate.label} required />
          <div className="flex items-center gap-3">
            <div
              className={cx(
                'bg-static-white shadow-ds-xsmall flex h-12 min-w-0 flex-1 items-center gap-2 rounded-md border px-4',
                dueInvalid ? 'border-cinnabar-300' : 'border-line-normal-normal',
              )}
            >
              <button
                type="button"
                onClick={openDatePicker}
                aria-invalid={dueInvalid || undefined}
                className={cx(
                  'text-body-1-reading min-w-0 flex-1 text-left outline-none',
                  dueDate ? 'text-label-normal' : 'text-label-assistive',
                )}
              >
                {dueDate ? dueDate.format('YYYY.MM.DD') : M.fields.dueDate.placeholder}
              </button>
              {dueDate && (
                <button
                  type="button"
                  aria-label="마감 날짜 지우기"
                  onClick={() => setDueDate(null)}
                  className="flex size-5 shrink-0 items-center justify-center"
                >
                  <CloseCircle aria-hidden />
                </button>
              )}
            </div>
            <span className="text-body-1-normal text-label-neutral shrink-0">
              {M.fields.dueDate.suffix}
            </span>
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <RequiredSectionTitle title={M.fields.message.label} required={false} />
          <TextArea
            id="child-request-message"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder={M.fields.message.placeholder}
            maxLength={M.fields.message.maxLength}
            height={112}
            helperText={M.fields.message.helperText}
          />
        </section>
      </div>

      <BottomActionBar type="submit" disabled={requestMission.isPending}>
        {M.submit}
      </BottomActionBar>

      <ResultModal
        open={sentRoomId !== null}
        title={M.sentTitle}
        description={M.sentDescription}
        actionLabel={M.sentAction}
        onAction={() => sentRoomId !== null && router.replace(ROUTES.child.missionChat(sentRoomId))}
        onClose={() => router.replace(ROUTES.child.mission)}
      />
    </form>
  );
}
