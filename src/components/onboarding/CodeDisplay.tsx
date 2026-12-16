type CodeDisplayProps = {
  code: string;
  length: number;
  ariaLabel: string;
};

export default function CodeDisplay({ code, length, ariaLabel }: CodeDisplayProps) {
  return (
    <div role="img" aria-label={ariaLabel} className="flex gap-1">
      {Array.from({ length }, (_, index) => (
        <span
          key={index}
          aria-hidden="true"
          className="bg-static-white border-line-normal-normal flex h-15 w-[36.5px] items-center justify-center rounded-md border-2 p-3"
        >
          <span className="text-headline-1-normal text-label-neutral tracking-[-0.0072px]">
            {code[index] ?? ''}
          </span>
        </span>
      ))}
    </div>
  );
}
