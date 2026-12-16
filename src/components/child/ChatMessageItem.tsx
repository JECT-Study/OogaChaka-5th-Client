'use client';

import dayjs from 'dayjs';
import Button from '@/components/common/button/Button';
import { cx } from '@/components/common/text/Fieldstyles';
import { CHILD_CHAT_MESSAGES as M } from '@/constants/childMission';
import { useProtectedImageUrl } from '@/hook/useProtectedImageUrl';
import type { ChildChatMessage } from '@/types/child/mission';

function ProtectedImage({ src, className }: { src: string; className: string }) {
  const resolved = useProtectedImageUrl(src);
  if (!resolved) return <div className={`bg-neutral-10 ${className}`} />;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={resolved} alt="" className={className} />;
}

const time = (iso: string) => dayjs(iso).format('A h:mm').replace('AM', '오전').replace('PM', '오후');

type ChatMessageItemProps = {
  message: ChildChatMessage;
  onRetry: () => void;
};

export default function ChatMessageItem({ message, onRetry }: ChatMessageItemProps) {
  switch (message.type) {
    case 'NOTICE':
      return (
        <p className="text-label-1-reading text-label-alternative py-2 text-center">
          {message.highlight && <strong className="text-label-neutral font-bold">{message.highlight}</strong>}
          {message.highlight ? ' ' : ''}
          {message.text}
        </p>
      );
    case 'TEXT': {
      const mine = message.sender === 'ME';
      return (
        <div className={cx('flex flex-col gap-1', mine ? 'items-end' : 'items-start')}>
          {!mine && (
            <span className="text-label-1-normal text-label-normal">{M.guardian}</span>
          )}
          <p
            className={cx(
              'text-body-1-reading max-w-[80%] rounded-[16px] px-4 py-2.5 whitespace-pre-line',
              mine ? 'bg-primary-subtle text-label-normal' : 'bg-static-white text-label-normal',
            )}
          >
            {message.text}
          </p>
          <span className="text-caption-2 text-label-assistive">{time(message.sentAt)}</span>
        </div>
      );
    }
    case 'PHOTO':
      return (
        <div className="flex flex-col items-end gap-1">
          <div className="relative w-[70%] overflow-hidden rounded-[16px]">
            <ProtectedImage src={message.photoUrl} className="aspect-square w-full object-cover" />
            <span className="bg-common-100/40 text-caption-2 text-static-white absolute right-3 bottom-3 rounded-full px-2.5 py-1">
              {M.directPhoto}
            </span>
          </div>
          <span className="text-caption-2 text-label-assistive">{time(message.sentAt)}</span>
        </div>
      );
    case 'RETRY_REQUEST':
      return (
        <div className="flex flex-col items-start gap-1">
          <span className="text-label-1-normal text-label-normal">{M.guardian}</span>
          <div className="bg-static-white flex w-[65%] flex-col gap-3 rounded-[16px] p-4 text-center">
            <p className="text-label-1-normal text-label-normal">{M.retryCardTitle}</p>
            <p className="text-caption-2 text-label-alternative">{message.reason}</p>
            {message.photoUrl && (
              <ProtectedImage
                src={message.photoUrl}
                className="aspect-[192/96] w-full rounded-[8px] object-cover"
              />
            )}
            <Button size="small" appearance="outlined" variant="neutral" width="100%" onClick={onRetry}>
              {M.retryCardAction}
            </Button>
          </div>
          <span className="text-caption-2 text-label-assistive">{time(message.sentAt)}</span>
        </div>
      );
    case 'REWARD':
      return (
        <div className="flex justify-end">
          <div className="bg-static-white flex w-[65%] flex-col items-center gap-2 rounded-[16px] px-4 py-6 text-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/chat/reward.png" alt="" className="h-[105px] w-full max-w-[192px] object-contain" />
            <p className="text-label-1-normal text-label-normal">{M.rewardTitle}</p>
            <p className="text-caption-2 text-label-alternative">{M.rewardDescription}</p>
            <span className="bg-saffron-100 border-saffron-300 text-label-1-normal text-label-normal mt-1 flex w-full items-center justify-center gap-2 rounded-[8px] border py-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/chat/point.png" alt="" width={20} height={18} />
              {M.rewardAmount(message.points)}
            </span>
          </div>
        </div>
      );
  }
}
