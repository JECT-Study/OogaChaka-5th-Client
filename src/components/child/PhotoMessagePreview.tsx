'use client';

import dayjs from 'dayjs';
import { useEffect, useMemo } from 'react';
import Button from '@/components/common/button/Button';
import { CHILD_CHAT_MESSAGES as M } from '@/constants/childMission';
import StackHeader from './StackHeader';
import VerificationSummary from './VerificationSummary';

type PhotoMessagePreviewProps = {
  file: File;
  mission: { title: string; points: number };
  sending: boolean;
  onRetake: () => void;
  onSend: () => void;
  onClose: () => void;
};

export default function PhotoMessagePreview({
  file,
  mission,
  sending,
  onRetake,
  onSend,
  onClose,
}: PhotoMessagePreviewProps) {
  const url = useMemo(() => URL.createObjectURL(file), [file]);
  useEffect(() => () => URL.revokeObjectURL(url), [url]);
  const takenAt = dayjs().format('A h:mm').replace('AM', '오전').replace('PM', '오후');

  return (
    <div className="bg-common-0 fixed inset-0 z-40 flex flex-col px-5 [font-feature-settings:'ss10']">
      <StackHeader title={M.photoPageTitle} onBack={onClose} />
      <div className="-mx-5 flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-5 pt-5 pb-4">
        <h2 className="text-headline-1-normal text-label-normal">{M.photoHeadline}</h2>
        <VerificationSummary title={mission.title} points={mission.points} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={url} alt="" className="aspect-[335/430] w-full rounded-[16px] object-cover" />
        <p className="text-label-2 text-label-alternative">{M.photoCaption(`오늘 ${takenAt}`)}</p>
      </div>
      <div className="flex flex-col gap-3 pb-[calc(20px+env(safe-area-inset-bottom,0px))]">
        <Button size="large" width="100%" appearance="outlined" disabled={sending} onClick={onRetake}>
          {M.retake}
        </Button>
        <Button size="large" width="100%" disabled={sending} onClick={onSend}>
          {M.sendPhoto}
        </Button>
      </div>
    </div>
  );
}
