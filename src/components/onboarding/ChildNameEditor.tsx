'use client';

import { useState, type FormEvent } from 'react';
import EditIcon from '@/components/Icon/Edit';
import Input from '@/components/common/text/Input';
import { ONBOARDING_MESSAGES } from '@/constants/onboarding';
import { isValidNickname } from './NicknameField';

type ChildNameEditorProps = {
  nickname: string;
  onSubmit: (nickname: string) => void;
  disabled?: boolean;
};

const { inviteShare, account } = ONBOARDING_MESSAGES;

export default function ChildNameEditor({ nickname, onSubmit, disabled }: ChildNameEditorProps) {
  const [draft, setDraft] = useState<string | null>(null);
  const editing = draft !== null;
  const invalid = editing && !isValidNickname(draft);

  function startEditing() {
    setDraft(nickname);
  }

  function finish(event?: FormEvent) {
    event?.preventDefault();
    if (draft === null || invalid) return;
    const next = draft.trim();
    setDraft(null);
    if (next !== nickname) onSubmit(next);
  }

  if (editing) {
    return (
      <form onSubmit={finish} className="flex w-full justify-center">
        <Input
          autoFocus
          value={draft}
          maxLength={8}
          width={200}
          status={invalid ? 'negative' : 'normal'}
          helperText={invalid ? account.nicknameHelper : undefined}
          aria-label={inviteShare.nicknameInputAriaLabel}
          enterKeyHint="done"
          onChange={(event) => setDraft(event.target.value)}
          onBlur={() => finish()}
          onKeyDown={(event) => {
            if (event.key === 'Escape') setDraft(null);
          }}
        />
      </form>
    );
  }

  return (
    <div className="flex items-center justify-center gap-2">
      <p className="text-heading-1 text-label-normal [font-feature-settings:'ss10'] tracking-[-0.0946px]">
        {nickname}
      </p>
      <button
        type="button"
        aria-label={inviteShare.editNicknameAriaLabel}
        disabled={disabled}
        onClick={startEditing}
        className="flex size-6 items-center justify-center disabled:cursor-not-allowed"
      >
        <EditIcon size={16} color="var(--color-neutral-50)" aria-hidden />
      </button>
    </div>
  );
}
