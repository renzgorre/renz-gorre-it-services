interface SectionHeaderProps {
  title: string;
  description?: string;
}

/** Heading on the left, supporting copy aligned to its baseline on the right. */
export function SectionHeader({ title, description }: SectionHeaderProps) {
  return (
    <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
      <h2 className="text-[2rem] leading-[1.08] font-semibold tracking-[-0.025em] text-black sm:text-5xl lg:col-span-7">
        {title}
      </h2>
      {description && (
        <p className="max-w-md text-base leading-relaxed text-neutral-600 lg:col-span-5 lg:justify-self-end lg:pb-1.5">
          {description}
        </p>
      )}
    </div>
  );
}

export const primaryButton =
  "inline-flex items-center justify-center gap-2 rounded-md bg-black px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-50";

export const textLink =
  "font-medium text-black underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-black";
