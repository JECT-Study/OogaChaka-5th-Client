import type { ReactNode } from 'react';
import { cx } from '@/components/common/text/Fieldstyles';

type InfoCardProps = {
  title: ReactNode;
  children?: ReactNode;
  tone?: 'neutral' | 'indigo';
  className?: string;
};

export default function InfoCard({ title, children, tone = 'neutral', className }: InfoCardProps) {
  return (
    <section
      className={cx(
        'flex flex-col gap-2 rounded-[16px] px-4 py-4 [font-feature-settings:\'ss10\']',
        tone === 'indigo' ? 'bg-space-indigo-100' : 'bg-neutral-5',
        className,
      )}
    >
      <h3 className="text-body-1-normal text-label-normal tracking-[-0.352px]">{title}</h3>
      {children && <div className="text-body-1-reading text-label-neutral">{children}</div>}
    </section>
  );
}
