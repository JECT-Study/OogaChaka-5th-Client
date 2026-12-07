import Link from 'next/link';
import { cx } from '@/components/common/text/Fieldstyles';
import { MISSION_REQUEST_MESSAGES, ROUTES } from '@/constants';

export type VerifyTab = 'verify' | 'requests';

interface IMissionVerifyTabHeaderProps {
  activeTab: VerifyTab;
}

const VERIFY_TABS: { id: VerifyTab; label: string; href: string }[] = [
  { id: 'verify', label: MISSION_REQUEST_MESSAGES.tabs.verify, href: ROUTES.parent.verify },
  {
    id: 'requests',
    label: MISSION_REQUEST_MESSAGES.tabs.requests,
    href: ROUTES.parent.verifyRequests,
  },
];

export default function MissionVerifyTabHeader({ activeTab }: IMissionVerifyTabHeaderProps) {
  return (
    <header className="bg-static-white pt-safe sticky top-0 z-20 -mx-5 px-5">
      <nav aria-label="미션 인증 및 요청" className="flex items-center gap-4">
        {VERIFY_TABS.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <Link
              key={tab.id}
              href={tab.href}
              aria-current={isActive ? 'page' : undefined}
              className={cx(
                "text-heading-1 inline-flex min-w-8 items-center justify-center py-2 text-center [font-feature-settings:'ss10'] whitespace-nowrap transition-colors",
                isActive ? 'text-label-strong' : 'text-label-assistive',
              )}
            >
              {tab.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
