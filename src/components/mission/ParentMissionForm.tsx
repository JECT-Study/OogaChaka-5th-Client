'use client';

import dayjs, { type Dayjs } from 'dayjs';
import { useRouter } from 'next/navigation';
import { useState, type CSSProperties, type FormEvent } from 'react';
import {
  Button,
  ChevronLeft,
  cx,
  IconButton,
  MissionTitle,
  RequiredSectionTitle,
  snackbar,
} from '@/components';
import Input from '@/components/common/text/Input';
import TextArea from '@/components/common/text/TextArea';
import CloseCircle from '@/components/Icon/input/Close';
import {
  MISSION_EDIT_MESSAGES,
  MISSION_REGISTER_MESSAGES,
  MOCK_CHILD_GROWTH,
  ROUTES,
} from '@/constants';
import { useGetMyFamily } from '@/service/family';
import { useCreateMission } from '@/service/mission';
import { useAuthStore } from '@/store/useAuthStore';
import { useOverlayStore } from '@/store/useOverlayStore';

export interface IParentMissionFormInitialValues {
  title: string;
  points: string;
  dueDate: Dayjs | null;
  message: string;
}

interface IParentMissionFormProps {
  mode: 'create' | 'edit';
  initialValues?: IParentMissionFormInitialValues;
  redirectTo?: string;
}

const SUBMIT_BUTTON_STYLE = {
  '--button-bg': 'var(--color-secondary-rest)',
  '--button-text': 'var(--color-static-white)',
  '--button-pressed-bg': 'var(--color-secondary-pressed)',
  '--button-pressed-text': 'var(--color-static-white)',
  '--button-focused-bg': 'var(--color-secondary-focused)',
  '--button-focused-text': 'var(--color-static-white)',
} as CSSProperties;

export default function ParentMissionForm({
  mode,
  initialValues,
  redirectTo = ROUTES.parent.home,
}: IParentMissionFormProps) {
  const router = useRouter();
  const { openOverlay } = useOverlayStore();
  const selectedChildId = useAuthStore((state) => state.selectedChildId);
  const { data: family } = useGetMyFamily();
  const childMember = family?.members.find((member) => member.familyRole === 'CHILD');
  const assignedChildId = selectedChildId ?? childMember?.userId ?? null;
  const childName = childMember?.nickname ?? MOCK_CHILD_GROWTH.childName;

  const createMission = useCreateMission({
    onSuccess: () => {
      router.replace(redirectTo);
    },
  });

  const isEdit = mode === 'edit';

  const registerCopy = MISSION_REGISTER_MESSAGES;
  const editCopy = MISSION_EDIT_MESSAGES;

  const initTitle = initialValues?.title ?? '';
  const initPoints = initialValues?.points ?? '';
  const initDueDate = initialValues?.dueDate ?? null;
  const initMessage = initialValues?.message ?? '';

  const [title, setTitle] = useState(initTitle);
  const [points, setPoints] = useState(initPoints);
  const [dueDate, setDueDate] = useState<Dayjs | null>(initDueDate);
  const [message, setMessage] = useState(initMessage);
  const [submitted, setSubmitted] = useState(false);

  const trimmedTitle = title.trim();
  const trimmedPoints = points.trim();
  const isPointsValid = /^\d+$/.test(trimmedPoints) && Number(trimmedPoints) > 0;

  const titleInvalid = submitted && trimmedTitle.length === 0;
  const pointsInvalid = submitted && !isPointsValid;
  const dueDateInvalid = submitted && !dueDate;

  const isDirty =
    title !== initTitle ||
    points !== initPoints ||
    message !== initMessage ||
    (dueDate?.format('YYYY.MM.DD') ?? '') !== (initDueDate?.format('YYYY.MM.DD') ?? '');

  const placeholderDate = dayjs().format('YYYY.MM.DD');

  function handleBack() {
    if (isEdit && isDirty) {
      openOverlay({
        type: 'confirm-dialog',
        title: editCopy.leaveModal.title,
        description: editCopy.leaveModal.description,
        secondaryLabel: editCopy.leaveModal.leaveLabel,
        primaryLabel: editCopy.leaveModal.stayLabel,
        primaryAppearance: 'outlined',
        onSecondary: () => router.back(),
      });
      return;
    }

    router.back();
  }

  function handleOpenDatePicker() {
    openOverlay({
      type: 'date-picker',
      initialDate: dueDate ?? dayjs(),
      minDate: dayjs().startOf('day'),
      onSelectDay: (selected) => {
        setDueDate(selected);
      },
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);

    if (trimmedTitle.length === 0 || !isPointsValid || !dueDate) {
      snackbar(registerCopy.validation.requiredMissing, {
        message: false,
        position: 'bottom-center',
      });
      return;
    }

    if (isEdit) {
      snackbar('미션 수정 API가 아직 준비 중이에요.', {
        message: false,
        position: 'bottom-center',
      });
      return;
    }

    if (assignedChildId === null) {
      snackbar('담당 자녀 정보를 불러오지 못했어요. 가족 연결 상태를 확인해 주세요.', {
        message: false,
        position: 'bottom-center',
      });
      return;
    }

    createMission.mutate({
      title: trimmedTitle,
      content: message.trim() || undefined,
      endDate: dueDate.format('YYYY-MM-DD'),
      rewardPoint: Number(trimmedPoints),
      assignedChildId,
    });
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="bg-common-0 flex min-h-0 flex-1 flex-col">
      <header className="bg-common-0 pt-safe -mx-5 flex min-h-11 shrink-0 items-center px-5">
        <IconButton
          icon={ChevronLeft}
          label="뒤로가기"
          iconSize={16}
          className="-ml-3"
          onClick={handleBack}
        />
        <h1 className="text-heading-1 text-label-normal px-2 py-2 [font-feature-settings:'ss10']">
          {isEdit ? editCopy.pageTitle : registerCopy.pageTitle}
        </h1>
      </header>

      <div className="-mx-5 flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-5 pt-5 pb-14">
        <section className="flex flex-col gap-2">
          <MissionTitle title={isEdit ? editCopy.title : registerCopy.title} />
          <p className="text-label-1-reading text-label-alternative [font-feature-settings:'ss10']">
            <strong className="font-bold">{childName}</strong> {registerCopy.descriptionSuffix}
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <RequiredSectionTitle title={registerCopy.fields.title.label} required />
          <Input
            id="parent-mission-title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            onClear={() => setTitle('')}
            placeholder={registerCopy.fields.title.placeholder}
            status={titleInvalid ? 'negative' : 'normal'}
            helperText={registerCopy.fields.title.helperText}
          />
        </section>

        <section className="flex flex-col gap-3">
          <RequiredSectionTitle title={registerCopy.fields.points.label} required />
          <Input
            id="parent-mission-points"
            inputMode="numeric"
            value={points}
            onChange={(event) => setPoints(event.target.value.replace(/[^\d]/g, ''))}
            onClear={() => setPoints('')}
            placeholder={registerCopy.fields.points.placeholder}
            status={pointsInvalid ? 'negative' : 'normal'}
            helperText={registerCopy.fields.points.helperText}
          />
        </section>

        <section className="flex flex-col gap-3">
          <RequiredSectionTitle title={registerCopy.fields.dueDate.label} required />
          <div className="flex items-center gap-3">
            <div
              className={cx(
                'bg-static-white shadow-ds-xsmall flex h-12 min-w-0 flex-1 items-center gap-2 rounded-md border px-4 transition-colors',
                dueDateInvalid
                  ? 'border-cinnabar-300'
                  : 'border-line-normal-normal focus-within:border-periwinkle-400',
              )}
            >
              <button
                type="button"
                onClick={handleOpenDatePicker}
                aria-invalid={dueDateInvalid || undefined}
                className={cx(
                  "text-body-1-reading min-w-0 flex-1 cursor-pointer text-left [font-feature-settings:'ss10'] outline-none",
                  dueDate ? 'text-label-normal' : 'text-label-assistive',
                )}
              >
                {dueDate ? dueDate.format('YYYY.MM.DD') : placeholderDate}
              </button>
              {dueDate && (
                <button
                  type="button"
                  aria-label="마감 날짜 지우기"
                  onClick={() => setDueDate(null)}
                  className="flex size-5 shrink-0 cursor-pointer items-center justify-center"
                >
                  <CloseCircle aria-hidden />
                </button>
              )}
            </div>
            <span className="text-body-1-normal text-label-neutral shrink-0 [font-feature-settings:'ss10']">
              {registerCopy.fields.dueDate.suffix}
            </span>
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <RequiredSectionTitle title={registerCopy.fields.message.label} required={false} />
          <TextArea
            id="parent-mission-message"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder={
              isEdit ? editCopy.messagePlaceholder : registerCopy.fields.message.placeholder
            }
            maxLength={registerCopy.fields.message.maxLength}
            height={112}
            helperText={isEdit ? undefined : registerCopy.fields.message.helperText}
          />
        </section>
      </div>

      <div className="relative z-10 -mx-5 -mt-10 flex shrink-0 flex-col bg-[linear-gradient(180deg,rgba(252,252,252,0)_0%,var(--color-static-white)_19%)] px-5 pt-10 pb-[calc(20px+env(safe-area-inset-bottom,0px))]">
        <Button
          type="submit"
          size="large"
          variant="neutral"
          appearance="filled"
          width="100%"
          disabled={createMission.isPending}
          style={SUBMIT_BUTTON_STYLE}
        >
          {createMission.isPending
            ? '등록 중...'
            : isEdit
              ? editCopy.submitAction
              : registerCopy.submitAction}
        </Button>
      </div>
    </form>
  );
}
