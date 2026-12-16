'use client';

import { useRouter } from 'next/navigation';
import { snackbar } from '@/components';
import Thumbnail from '@/components/common/Thumnail';
import SettingsRow from '@/components/child/SettingsRow';
import { CHILD_SETTINGS_MESSAGES as M, ROUTES } from '@/constants';
import { useRequireRole } from '@/hook/useRequireRole';
import { useGetChildSettings } from '@/service/child';

export default function ChildSettingsPage() {
  const router = useRouter();
  const allowed = useRequireRole('child');
  const { data } = useGetChildSettings();

  if (!allowed) return null;

  function handleMenu(id: string) {
    if (id === 'account') {
      router.push(ROUTES.child.settingsAccount);
      return;
    }
    snackbar(M.preparing, { message: false, position: 'bottom-center' });
  }

  return (
    <div className="pt-safe flex flex-col gap-6 pb-6 [font-feature-settings:'ss10']">
      <h1 className="text-label-strong py-2 text-[22px] leading-[1.364] font-semibold tracking-[-0.0946px]">
        {M.pageTitle}
      </h1>

      <section className="bg-neutral-5 flex items-center gap-4 rounded-[20px] p-3">
        <Thumbnail src={data?.profileImageUrl} alt="" width={64} height={64} className="rounded-full" />
        <span className="text-headline-1-normal text-label-normal">{data?.nickname}</span>
      </section>

      <nav className="flex flex-col">
        {M.menu.map((item) => (
          <SettingsRow key={item.id} label={item.label} onClick={() => handleMenu(item.id)} />
        ))}
      </nav>
    </div>
  );
}
