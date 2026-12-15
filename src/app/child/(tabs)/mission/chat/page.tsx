'use client';

import dayjs from 'dayjs';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useState } from 'react';
import { Dropdown, Empty, cx } from '@/components';
import Thumbnail from '@/components/common/Thumnail';
import { CHILD_CHAT_MESSAGES as M, ROUTES } from '@/constants';
import { useRequireRole } from '@/hook/useRequireRole';
import { useGetChatRooms } from '@/service/child';
import type { ChildChatRoomStatus, ChildChatTab } from '@/types/child/mission';

const STATUS_STYLE: Record<ChildChatRoomStatus, string> = {
  WAITING: 'bg-status-background-warning text-status-foreground-warning',
  NEEDS_FIX: 'bg-status-background-warning text-status-foreground-warning',
  REQUESTED: 'bg-primary-subtle text-primary-normal',
  DONE: 'bg-status-foreground-positive text-static-white',
  FAILED: 'bg-status-background-danger text-status-foreground-danger',
};

const TABS: readonly ChildChatTab[] = ['IN_PROGRESS', 'REQUEST', 'ENDED'];

function ChatListContent() {
  const router = useRouter();
  const allowed = useRequireRole('child');
  const initialTab = useSearchParams().get('tab') as ChildChatTab | null;
  const [tab, setTab] = useState<ChildChatTab>(
    initialTab && TABS.includes(initialTab) ? initialTab : 'IN_PROGRESS',
  );
  const [sort, setSort] = useState('REGISTERED');
  const { data } = useGetChatRooms(tab, sort);

  if (!allowed) return null;

  return (
    <div className="pt-safe flex flex-col pb-6 [font-feature-settings:'ss10']">
      <h1 className="text-label-strong py-2 text-[22px] leading-[1.364] font-semibold tracking-[-0.0946px]">
        {M.pageTitle}
      </h1>

      <div role="tablist" className="mt-4 flex gap-2">
        {M.tabs.map((item) => {
          const active = item.id === tab;
          const badge = item.id === 'REQUEST' ? (data?.requestUnreadCount ?? 0) : 0;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className={cx(
                'text-body-1-normal flex h-11 items-center gap-1.5 rounded-full border px-5',
                active
                  ? 'bg-secondary-rest border-secondary-rest text-static-white'
                  : 'border-line-normal-normal text-label-neutral bg-static-white',
              )}
            >
              {item.label}
              {badge > 0 && (
                <span className="bg-bubblegum-tint-500 text-static-white flex size-5 items-center justify-center rounded-full text-[12px] font-bold">
                  {badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex items-center justify-between">
        <h2 className="text-heading-2 text-label-normal">{M.filterAll}</h2>
        <Dropdown
          active
          variant="neutral"
          list={M.sorts}
          value={sort}
          onChange={setSort}
          icon={<Image src="/figma/mission-filter-chevron.svg" width={24} height={24} alt="" />}
        />
      </div>

      {data && data.reviewCount > 0 && (
        <div className="bg-space-indigo-600 -mx-5 mt-4 flex items-center justify-between px-5 py-4">
          <span className="text-headline-1-normal text-static-white">{M.reviewTitle}</span>
          <span className="bg-static-white text-caption-2 text-space-indigo-800 rounded-full px-3 py-1.5 font-semibold">
            {M.reviewBadge(data.reviewCount)}
          </span>
        </div>
      )}

      {data && data.rooms.length === 0 ? (
        <div className="-mx-5 mt-6">
          <Empty title={M.empty} />
        </div>
      ) : (
        <ul className="-mx-5 flex flex-col">
          {data?.rooms.map((room) => (
            <li key={room.chatRoomId} className="border-line-normal-alternative border-b last:border-b-0">
              <button
                type="button"
                onClick={() => router.push(ROUTES.child.missionChat(room.chatRoomId))}
                className="active:bg-label-normal/5 flex w-full items-center gap-3 px-5 py-6 text-left"
              >
                <Thumbnail src={room.thumbnailUrl} alt="" width={84} height={56} className="aspect-auto rounded-[8px]" />
                <div className="flex min-w-0 flex-1 flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-body-1-normal text-label-normal truncate">{room.title}</span>
                    <span className={cx('text-caption-2 shrink-0 rounded-[6px] px-1.5 py-1 font-medium', STATUS_STYLE[room.status])}>
                      {M.status[room.status]}
                    </span>
                  </div>
                  <span className="text-label-2 text-label-alternative truncate">{room.preview}</span>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-2 self-stretch">
                  <span className="text-caption-2 text-label-assistive">
                    {dayjs(room.updatedAt).format('MM.DD')}
                  </span>
                  {room.unreadCount > 0 && (
                    <span className="bg-bubblegum-tint-500 text-static-white flex size-5 items-center justify-center rounded-full text-[12px] font-bold">
                      {room.unreadCount}
                    </span>
                  )}
                </div>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function ChildChatListPage() {
  return (
    <Suspense fallback={null}>
      <ChatListContent />
    </Suspense>
  );
}
