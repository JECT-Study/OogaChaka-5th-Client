'use client';

import { useState, type ChangeEvent } from 'react';
import Input from '@/components/common/text/Input';
import RequiredSectionTitle from '@/components/common/mission/RequiredSectionTitle';
import { ONBOARDING_MESSAGES } from '@/constants/onboarding';
import { NICKNAME_PATTERN } from '@/types/user/types';

type NicknameFieldProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  notices?: readonly string[];
  disabled?: boolean;
};

const MAX_LENGTH = 8;

export function isValidNickname(value: string) {
  return NICKNAME_PATTERN.test(value.trim());
}

export default function NicknameField({
  value,
  onChange,
  placeholder,
  notices,
  disabled,
}: NicknameFieldProps) {
  const [touched, setTouched] = useState(false);
  const { account } = ONBOARDING_MESSAGES;
  const invalid = touched && value.length > 0 && !isValidNickname(value);

  return (
    <section className="flex flex-col gap-2">
      <RequiredSectionTitle title={account.nicknameLabel} />
      <Input
        value={value}
        placeholder={placeholder}
        maxLength={MAX_LENGTH}
        disabled={disabled}
        status={invalid ? 'negative' : 'normal'}
        helperText={account.nicknameHelper}
        aria-label={account.nicknameLabel}
        enterKeyHint="done"
        onBlur={() => setTouched(true)}
        onChange={(event: ChangeEvent<HTMLInputElement>) => onChange(event.target.value)}
        onClear={() => onChange('')}
      />
      {notices && (
        <ul className="flex flex-col gap-2 px-1">
          {notices.map((notice) => (
            <li
              key={notice}
              className="text-label-2 text-neutral-60 [font-feature-settings:'ss10'] tracking-[0.0325px]"
            >
              {notice}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
