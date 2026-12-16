'use client';

import dayjs from 'dayjs';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useRef, useState, type FormEvent } from 'react';
import { ChevronLeft, cx, Empty, IconButton, snackbar } from '@/components';
import ChatMessageItem from '@/components/child/ChatMessageItem';
import PhotoMessagePreview from '@/components/child/PhotoMessagePreview';
import Thumbnail from '@/components/common/Thumnail';
import { CHILD_CHAT_MESSAGES as M, ROUTES } from '@/constants';
import { useCameraCapture } from '@/hook/useCameraCapture';
import { useRequireRole } from '@/hook/useRequireRole';
import { useGetChatRoom, useSendChatMessage } from '@/service/child';

const STATUS_STYLE = {
  WAITING: 'bg-status-background-warning text-status-foreground-warning',
  NEEDS_FIX: 'bg-status-background-warning text-status-foreground-warning',
  REQUESTED: 'bg-primary-subtle text-primary-normal',
  DONE: 'bg-status-background-positive text-status-foreground-positive',
  FAILED: 'bg-status-background-danger text-status-foreground-danger',
} as const;

function ChatRoomContent() {
  const router = useRouter();
  const allowed = useRequireRole('child');
  const raw = Number(useSearchParams().get('chatRoomId'));
  const chatRoomId = Number.isSafeInteger(raw) && raw > 0 ? raw : null;
  const { data, isError } = useGetChatRoom(chatRoomId);
  const send = useSendChatMessage(chatRoomId);
  const [text, setText] = useState('');
  const [photo, setPhoto] = useState<File | null>(null);
  const { requestCapture, inputProps } = useCameraCapture(setPhoto);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' });
  }, [data?.messages.length]);

  if (!allowed) return null;

  function handleSend(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = text.trim();
    if (!value || send.isPending) return;
    send.mutate(
      { text: value },
      {
        onSuccess: () => setText(''),
        onError: () => snackbar(M.sendFailed, { message: false, position: 'bottom-center' }),
      },
    );
  }

  function handleSendPhoto() {
    if (!photo) return;
    send.mutate(
      { image: photo },
      {
        onSuccess: () => setPhoto(null),
        onError: () => snackbar(M.sendFailed, { message: false, position: 'bottom-center' }),
      },
    );
  }

  if (chatRoomId === null || (isError && !data)) {
    return (
      <div className="flex flex-1 flex-col">
        <header className="pt-safe flex min-h-11 items-center">
          <IconButton icon={ChevronLeft} label="뒤로가기" iconSize={16} className="-ml-3" onClick={() => router.back()} />
        </header>
        <div className="-mx-5 flex flex-1 items-center">
          <Empty title={M.loadFailed} />
        </div>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="-mx-5 flex min-h-0 flex-1 flex-col [font-feature-settings:'ss10']">
      <header className="bg-common-0 pt-safe relative flex shrink-0 flex-col items-center px-5 pb-4">
        <IconButton
          icon={ChevronLeft}
          label="뒤로가기"
          iconSize={16}
          className="absolute top-[calc(env(safe-area-inset-top,0px))] left-2"
          onClick={() => router.back()}
        />
        <h1 className="text-heading-2 text-label-normal py-2">{M.pageTitle}</h1>
        <p className="flex items-center gap-2">
          <span className="text-label-1-reading text-label-alternative">
            {dayjs(data.mission.dueDate).format('MM.DD')}
            {M.dueSuffix}
          </span>
          <span className={cx('text-caption-2 rounded-[6px] px-1.5 py-1 font-medium', STATUS_STYLE[data.status])}>
            {M.status[data.status]}
          </span>
        </p>
      </header>

      <div className="bg-neutral-10 flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-5 py-4">
        <button
          type="button"
          onClick={() => router.push(ROUTES.child.missionDetail(data.mission.missionId))}
          className="bg-static-white flex items-center gap-3 rounded-[16px] p-3 text-left shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
        >
          <Thumbnail src={data.thumbnailUrl} alt="" width={68} height={68} className="rounded-[8px]" />
          <span className="flex min-w-0 flex-1 flex-col gap-1">
            <span className="text-body-1-normal text-label-normal truncate">{data.mission.title}</span>
            <span className="text-label-2 text-label-alternative truncate">{data.mission.description}</span>
          </span>
          <ChevronLeft size={12} className="text-label-assistive rotate-180" />
        </button>

        {data.messages.map((message) => (
          <ChatMessageItem
            key={message.id}
            message={message}
            onRetry={() => router.push(ROUTES.child.missionRetry(data.mission.missionId))}
          />
        ))}
        <div ref={endRef} />
      </div>

      <form
        onSubmit={handleSend}
        className="bg-common-0 flex shrink-0 items-center gap-3 px-5 pt-3 pb-[calc(12px+env(safe-area-inset-bottom,0px))]"
      >
        <button
          type="button"
          aria-label={M.camera}
          onClick={requestCapture}
          className="border-line-normal-normal flex size-14 shrink-0 items-center justify-center rounded-[12px] border"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/chat/camera.svg" alt="" width={25} height={25} />
        </button>
        <input {...inputProps} />
        <div className="border-line-normal-normal flex h-14 min-w-0 flex-1 items-center gap-2 rounded-[12px] border pr-2 pl-3">
          <input
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder={M.inputPlaceholder}
            className="text-body-1-reading placeholder:text-label-assistive min-w-0 flex-1 bg-transparent outline-none"
          />
          <button
            type="submit"
            aria-label={M.send}
            disabled={!text.trim() || send.isPending}
            className="flex size-8 shrink-0 items-center justify-center disabled:opacity-40"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/chat/send.svg" alt="" width={32} height={32} />
          </button>
        </div>
      </form>

      {photo && (
        <PhotoMessagePreview
          file={photo}
          mission={data.mission}
          sending={send.isPending}
          onRetake={requestCapture}
          onSend={handleSendPhoto}
          onClose={() => setPhoto(null)}
        />
      )}
    </div>
  );
}

export default function ChildChatRoomPage() {
  return (
    <Suspense fallback={null}>
      <ChatRoomContent />
    </Suspense>
  );
}
