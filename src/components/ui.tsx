interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeader({ eyebrow, title, description }: SectionHeaderProps) {
  return (
    <div className="grid gap-4 md:grid-cols-12 md:gap-8">
      <p className="text-sm font-medium text-neutral-500 md:col-span-3 md:pt-2">{eyebrow}</p>
      <div className="md:col-span-9">
        <h2 className="max-w-3xl text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl sm:leading-[1.15]">
          {title}
        </h2>
        {description && (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-600">{description}</p>
        )}
      </div>
    </div>
  );
}
