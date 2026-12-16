'use client';

import { useState } from 'react';
import { ChevronDown, cx } from '@/components';
import Button from '@/components/common/button/Button';
import StepCheck from '@/components/Icon/StepCheck';
import { ONBOARDING_MESSAGES } from '@/constants/onboarding';
import OnboardingSheet from './OnboardingSheet';

type ConsentSheetProps = {
  open: boolean;
  loading?: boolean;
  onClose: () => void;
  onAgree: () => void;
};

const { consent } = ONBOARDING_MESSAGES;
type ConsentKey = (typeof consent.items)[number]['key'];

const LINK_CLASS =
  'text-body-2-normal text-primary-normal w-fit font-semibold tracking-[0.021px] underline';

export default function ConsentSheet({ open, loading, onClose, onAgree }: ConsentSheetProps) {
  const [checked, setChecked] = useState<Record<ConsentKey, boolean>>({
    terms: false,
    privacy: false,
  });
  const [expanded, setExpanded] = useState<Record<ConsentKey, boolean>>({
    terms: true,
    privacy: true,
  });

  const allChecked = consent.items.every((item) => checked[item.key]);

  return (
    <OnboardingSheet
      open={open}
      title={consent.title}
      description={consent.description}
      onClose={onClose}
      footer={
        <Button
          size="large"
          width="100%"
          disabled={!allChecked || loading}
          onClick={onAgree}
        >
          {consent.submit}
        </Button>
      }
    >
      {consent.items.map((item) => (
        <div
          key={item.key}
          className="bg-neutral-5 border-line-normal-normal flex flex-col gap-3 rounded-md border px-4 py-3.5"
        >
          <div className="flex items-center gap-2">
            <button
              type="button"
              role="checkbox"
              aria-checked={checked[item.key]}
              onClick={() => setChecked((prev) => ({ ...prev, [item.key]: !prev[item.key] }))}
              className="flex min-w-0 flex-1 items-center gap-2 text-left"
            >
              <span className="flex shrink-0 pt-0.5">
                <StepCheck
                  size={18}
                  color={
                    checked[item.key] ? 'var(--color-primary-strong)' : 'var(--color-neutral-40)'
                  }
                  aria-hidden
                />
              </span>
              <span className="text-body-2-normal text-label-normal font-semibold tracking-[0.021px]">
                {item.title}
              </span>
            </button>
            <button
              type="button"
              aria-expanded={expanded[item.key]}
              aria-label={item.title}
              onClick={() => setExpanded((prev) => ({ ...prev, [item.key]: !prev[item.key] }))}
              className="flex size-6 shrink-0 items-center justify-center"
            >
              <ChevronDown
                size={14}
                className={cx(
                  'text-label-alternative transition-transform',
                  expanded[item.key] && 'rotate-180',
                )}
              />
            </button>
          </div>
          {expanded[item.key] && (
            <>
              <p className="text-label-2 text-label-neutral tracking-[0.0325px]">{item.body}</p>
              <a href={item.href} target="_blank" rel="noreferrer" className={LINK_CLASS}>
                {consent.viewFull}
              </a>
            </>
          )}
        </div>
      ))}

      <a
        href={consent.policyHref}
        target="_blank"
        rel="noreferrer"
        className="bg-neutral-5 border-line-normal-normal text-body-2-normal text-label-normal flex items-center justify-between rounded-md border px-4 py-3.5 font-semibold tracking-[0.021px]"
      >
        {consent.policyLink}
        <ChevronDown size={14} className="text-label-alternative -rotate-90" />
      </a>

      <p className="bg-primary-subtle text-label-1-reading text-label-neutral rounded-md px-4 py-3 tracking-[0.028px]">
        {consent.notice}
      </p>
    </OnboardingSheet>
  );
}
