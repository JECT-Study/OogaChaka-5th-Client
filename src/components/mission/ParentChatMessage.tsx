'use client';

import Image from 'next/image';
import ThumbnailDefault from '@/components/Icon/ThumbnailDefault';
import { MISSION_CHAT_ROOM_MESSAGES as M } from '@/constants/mission';
import { useProtectedImageUrl } from '@/hook/useProtectedImageUrl';

const TIME_CLASS = "text-body-2-reading text-label-alternative [font-feature-settings:'ss10']";

/** 부모(나)가 보낸 오른쪽 말풍선 */
export function ParentBubble({ text, time }: { text: string; time: string }) {
  return (
    <div className="flex w-full flex-col items-end gap-2">
      <div className="bg-primary-subtle max-w-[80%] rounded-tl-[16px] rounded-br-[16px] rounded-bl-[16px] px-4 py-2.5">
        <p className="text-body-1-reading text-label-normal [font-feature-settings:'ss10'] break-words">
          {text}
        </p>
      </div>
      {time && <time className={TIME_CLASS}>{time}</time>}
    </div>
  );
}

function VerificationPhoto({ imageUrl, onClick }: { imageUrl: string; onClick?: () => void }) {
  const src = useProtectedImageUrl(imageUrl);

  return (
    <button
      type="button"
      disabled={!onClick}
      onClick={onClick}
      aria-label={onClick ? '미션 인증 상세 보기' : '이전 미션 인증 사진'}
      className="border-line-normal-normal relative flex size-[228px] shrink-0 cursor-pointer items-end justify-end overflow-hidden rounded-md border p-3 transition-opacity active:opacity-90 disabled:cursor-default disabled:active:opacity-100"
    >
      {src ? (
        <Image
          src={src}
          alt="미션 인증 사진"
          fill
          unoptimized
          sizes="228px"
          className="object-cover"
        />
      ) : (
        <div className="bg-fill-alternative absolute inset-0 flex items-center justify-center">
          <ThumbnailDefault size={48} background="transparent" aria-hidden />
        </div>
      )}
      <span className="border-line-solid-alternative text-static-white relative z-10 inline-flex items-center gap-1.5 rounded-full border bg-white/35 px-3 py-2 [font-feature-settings:'ss10'] text-[12px] leading-[1.333] font-semibold backdrop-blur-[4.3px]">
        <Image src="/figma/chat-camera-badge.svg" width={12} height={12} alt="" />
        <span>{M.captureBadgeLabel}</span>
      </span>
    </button>
  );
}

interface IChildChatEntryProps {
  childName: string;
  message: string | null;
  time: string;
  /** "{자녀}가 미션을 인증했어요"처럼 이름 뒤에 붙는 안내. 없으면 말풍선만 보여 준다. */
  noticeSuffix?: string;
  imageUrl?: string | null;
  onImageClick?: () => void;
}

/** 자녀가 보낸 메시지 한 건 (말풍선 + 안내 + 인증 사진) */
export function ChildChatEntry({
  childName,
  message,
  time,
  noticeSuffix,
  imageUrl,
  onImageClick,
}: IChildChatEntryProps) {
  return (
    <div className="flex w-full flex-col gap-5">
      <div className="flex items-center gap-2">
        <div className="bg-fill-normal flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-md">
          <Image
            src="/figma/chat-child-avatar.png"
            alt={childName}
            width={40}
            height={40}
            className="size-10 object-cover"
          />
        </div>
        <span className="text-body-2-normal text-label-normal [font-feature-settings:'ss10']">
          {childName}
        </span>
      </div>

      <div className="flex w-full flex-col items-start gap-3">
        {message && (
          <div className="flex w-full flex-col items-start gap-2">
            <div className="bg-background-elevated-normal max-w-[80%] rounded-tr-[16px] rounded-br-[16px] rounded-bl-[16px] px-4 py-2.5">
              <p className="text-body-1-reading text-label-normal [font-feature-settings:'ss10'] break-words">
                {message}
              </p>
            </div>
            {time && <time className={TIME_CLASS}>{time}</time>}
          </div>
        )}

        {noticeSuffix && (
          <p className="flex w-full items-center justify-center gap-1 text-center [font-feature-settings:'ss10'] text-[16px] leading-[1.5]">
            <span className="text-label-neutral font-semibold tracking-[-0.352px]">
              {childName}
            </span>
            <span className="text-label-alternative font-normal">{noticeSuffix}</span>
          </p>
        )}

        {imageUrl && <VerificationPhoto imageUrl={imageUrl} onClick={onImageClick} />}
      </div>
    </div>
  );
}
