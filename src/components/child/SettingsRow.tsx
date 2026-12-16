import { ChevronLeft } from '@/components';

type SettingsRowProps = {
  label: string;
  onClick?: () => void;
  chevron?: boolean;
};

export default function SettingsRow({ label, onClick, chevron = true }: SettingsRowProps) {
  const content = (
    <>
      <span className="text-body-1-reading text-label-normal">{label}</span>
      {chevron && <ChevronLeft size={12} className="rotate-180" />}
    </>
  );
  if (!onClick) {
    return <div className="flex h-[62px] items-center justify-between px-2">{content}</div>;
  }
  return (
    <button
      type="button"
      onClick={onClick}
      className="active:bg-label-normal/5 flex h-[62px] w-full items-center justify-between rounded-md px-2 text-left"
    >
      {content}
    </button>
  );
}
