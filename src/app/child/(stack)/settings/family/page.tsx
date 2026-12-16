'use client';

import { snackbar } from '@/components';
import { InfoCard, StackHeader } from '@/components/child';
import SettingsRow from '@/components/child/SettingsRow';
import Thumbnail from '@/components/common/Thumnail';
import { ChevronLeft } from '@/components';
import { CHILD_SETTINGS_MESSAGES as M } from '@/constants';
import { useRequireRole } from '@/hook/useRequireRole';
import { useGetChildSettings } from '@/service/child';

export default function ChildFamilyPage() {
  const allowed = useRequireRole('child');
  const { data } = useGetChildSettings();

  if (!allowed) return null;

  const preparing = () => snackbar(M.preparing, { message: false, position: 'bottom-center' });

  return (
    <div className="flex min-h-0 flex-1 flex-col [font-feature-settings:'ss10']">
      <StackHeader title={M.familyTitle} />
      <div className="-mx-5 flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-5 pt-5 pb-10">
        {data && (
          <button
            type="button"
            onClick={preparing}
            className="bg-neutral-5 flex items-center gap-4 rounded-[20px] p-3 text-left"
          >
            <Thumbnail src={data.guardian.profileImageUrl} alt="" width={64} height={64} className="rounded-full" />
            <span className="flex min-w-0 flex-1 flex-col gap-1">
              <span className="text-headline-1-normal text-label-normal">
                {M.guardianProfile(data.guardian.name, data.guardian.relation)}
              </span>
              <span className="text-caption-2 text-label-neutral">{M.viewProfile}</span>
            </span>
            <ChevronLeft size={12} className="rotate-180" />
          </button>
        )}
        <InfoCard title={M.familyConnectTitle}>
          <span className="text-label-1-reading text-label-neutral">{M.familyConnectDescription}</span>
        </InfoCard>
        <div className="pt-4">
          <SettingsRow label={M.guardianConsent} onClick={preparing} />
        </div>
      </div>
    </div>
  );
}
