export default function LoginDivider({ label }: { label: string }) {
  return (
    <div className="-mx-2.5 flex items-center gap-2.5 p-2.5">
      <span className="text-neutral-60 text-[12px] leading-5">{label}</span>
      <span aria-hidden="true" className="bg-line-normal-strong h-px flex-1" />
    </div>
  );
}
