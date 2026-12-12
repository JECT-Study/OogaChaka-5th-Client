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
import { MISSION_REGISTER_MESSAGES, MOCK_CHILD_GROWTH, ROUTES } from '@/constants';
import { useOverlayStore } from '@/store/useOverlayStore';

const SUBMIT_BUTTON_STYLE = {
  '--button-bg': 'var(--color-secondary-rest)',
  '--button-text': 'var(--color-static-white)',
  '--button-pressed-bg': 'var(--color-secondary-pressed)',
  '--button-pressed-text': 'var(--color-static-white)',
  '--button-focused-bg': 'var(--color-secondary-focused)',
  '--button-focused-text': 'var(--color-static-white)',
} as CSSProperties;

export default function ParentMissionRegisterPage() {
  const router = useRouter();
  const { openOverlay } = useOverlayStore();
  const copy = MISSION_REGISTER_MESSAGES;

  const [title, setTitle] = useState('');
  const [points, setPoints] = useState('');
  const [dueDate, setDueDate] = useState<Dayjs | null>(null);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const trimmedTitle = title.trim();
  const trimmedPoints = points.trim();
  const isPointsValid = /^\d+$/.test(trimmedPoints) && Number(trimmedPoints) > 0;

  const titleInvalid = submitted && trimmedTitle.length === 0;
  const pointsInvalid = submitted && !isPointsValid;
  const dueDateInvalid = submitted && !dueDate;

  const placeholderDate = dayjs().format('YYYY.MM.DD');

  function handleOpenDatePicker() {
    openOverlay({
      type: 'date-picker',
      initialDate: dueDate ?? dayjs(),
      onSelectDay: (selected) => {
        setDueDate(selected);
      },
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);

    if (trimmedTitle.length === 0 || !isPointsValid || !dueDate) {
      snackbar(copy.validation.requiredMissing, {
        message: false,
        position: 'bottom-center',
      });
      return;
    }

    // TODO: 미션 등록 API 연동 시 mutation 호출로 교체
    snackbar(copy.submitSuccess, {
      message: true,
      position: 'bottom-center',
    });
    router.replace(ROUTES.parent.home);
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="bg-common-0 flex min-h-0 flex-1 flex-col"
    >
      <header className="bg-common-0 pt-safe -mx-5 flex min-h-11 shrink-0 items-center px-5">
        <IconButton
          icon={ChevronLeft}
          label="뒤로가기"
          iconSize={16}
          className="-ml-3"
          onClick={() => router.back()}
        />
        <h1 className="text-heading-1 text-label-normal px-2 py-2 [font-feature-settings:'ss10']">
          {copy.pageTitle}
        </h1>
      </header>

      <div className="-mx-5 flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-5 pt-5 pb-14">
        <section className="flex flex-col gap-2">
          <MissionTitle title={copy.title} />
          <p className="text-label-1-normal text-label-alternative [font-feature-settings:'ss10'] font-medium tracking-[0.028px]">
            <strong className="font-bold">{MOCK_CHILD_GROWTH.childName}</strong>{' '}
            {copy.descriptionSuffix}
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <RequiredSectionTitle title={copy.fields.title.label} required />
          <Input
            id="mission-register-title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            onClear={() => setTitle('')}
            placeholder={copy.fields.title.placeholder}
            status={titleInvalid ? 'negative' : 'normal'}
            helperText={copy.fields.title.helperText}
          />
        </section>

        <section className="flex flex-col gap-3">
          <RequiredSectionTitle title={copy.fields.points.label} required />
          <Input
            id="mission-register-points"
            inputMode="numeric"
            value={points}
            onChange={(event) => setPoints(event.target.value.replace(/[^\d]/g, ''))}
            onClear={() => setPoints('')}
            placeholder={copy.fields.points.placeholder}
            status={pointsInvalid ? 'negative' : 'normal'}
            helperText={copy.fields.points.helperText}
          />
        </section>

        <section className="flex flex-col gap-3">
          <RequiredSectionTitle title={copy.fields.dueDate.label} required />
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleOpenDatePicker}
              aria-invalid={dueDateInvalid || undefined}
              className={cx(
                "bg-static-white text-body-1-reading shadow-ds-xsmall flex h-12 min-w-0 flex-1 cursor-pointer items-center rounded-md border px-4 text-left [font-feature-settings:'ss10'] transition-colors",
                dueDateInvalid
                  ? 'border-cinnabar-300'
                  : 'border-line-normal-normal focus-visible:border-periwinkle-400',
                dueDate ? 'text-label-normal' : 'text-label-assistive',
              )}
            >
              {dueDate ? dueDate.format('YYYY.MM.DD') : placeholderDate}
            </button>
            <span className="text-body-1-normal text-label-neutral shrink-0 [font-feature-settings:'ss10']">
              {copy.fields.dueDate.suffix}
            </span>
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <RequiredSectionTitle title={copy.fields.message.label} required={false} />
          <TextArea
            id="mission-register-message"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder={copy.fields.message.placeholder}
            maxLength={copy.fields.message.maxLength}
            height={112}
            helperText={copy.fields.message.helperText}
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
          style={SUBMIT_BUTTON_STYLE}
        >
          {copy.submitAction}
        </Button>
      </div>
    </form>
  );
}
