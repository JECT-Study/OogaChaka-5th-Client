'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ChevronDown, cx } from '@/components';
import { BottomActionBar, OnboardingHeading } from '@/components/onboarding';
import { CHILD_GUIDE_MESSAGES as M, ROUTES } from '@/constants';
import { useRequireRole } from '@/hook/useRequireRole';

export default function ChildGuidePage() {
  const router = useRouter();
  const allowed = useRequireRole('child');
  const [openIndex, setOpenIndex] = useState<number | null>(1);

  if (!allowed) return null;

  return (
    <div className="pt-safe flex min-h-0 flex-1 flex-col [font-feature-settings:'ss10']">
      <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto pt-16 pb-10">
        <OnboardingHeading title={M.title} description={M.description} align="left" />
        <ul className="flex flex-col gap-4">
          {M.items.map((item, index) => {
            const open = openIndex === index;
            return (
              <li key={item.title} className="flex flex-col gap-4">
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenIndex(open ? null : index)}
                  className="text-body-1-normal text-label-normal flex items-center gap-2.5 text-left"
                >
                  {item.title}
                  <ChevronDown
                    size={12}
                    className={cx('text-label-alternative transition-transform', open && 'rotate-180')}
                  />
                </button>
                {open && item.body && (
                  <p className="text-body-2-reading text-label-alternative">{item.body}</p>
                )}
              </li>
            );
          })}
        </ul>
      </div>
      <BottomActionBar onClick={() => router.replace(ROUTES.onboarding.childNotification)}>
        {M.next}
      </BottomActionBar>
    </div>
  );
}
