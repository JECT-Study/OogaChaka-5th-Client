import Link from 'next/link';
import ChevronRight from '@/components/Icon/ChevronRight';
import { PARENT_HOME_MESSAGES, ROUTES } from '@/constants';

interface IHomeMissionRequestBannerProps {
  hasRequests: boolean;
}

export default function HomeMissionRequestBanner({ hasRequests }: IHomeMissionRequestBannerProps) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-heading-2 text-label-normal [font-feature-settings:'ss10']">
        {PARENT_HOME_MESSAGES.requestSectionTitle}
      </h2>

      {hasRequests ? (
        <Link
          href={ROUTES.parent.verify}
          className="bg-primary-subtle border-line-normal-normal flex w-full items-center justify-between rounded-sm border px-5 py-3 transition-opacity active:opacity-80"
        >
          <span className="text-body-1-normal text-primary-strong [font-feature-settings:'ss10'] tracking-[-0.352px]">
            {PARENT_HOME_MESSAGES.incomingRequestLabel}
          </span>
          <span className="flex size-6 shrink-0 items-center justify-center">
            <ChevronRight size={14} color="var(--color-label-assistive)" aria-hidden />
          </span>
        </Link>
      ) : (
        <div className="bg-interaction-disabled border-line-normal-alternative flex w-full items-center rounded-sm border p-3">
          <p className="text-body-1-reading text-label-disabled [font-feature-settings:'ss10']">
            {PARENT_HOME_MESSAGES.emptyRequestLabel}
          </p>
        </div>
      )}
    </section>
  );
}
