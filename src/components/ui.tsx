interface SectionHeaderProps {
  title: string;
  description?: string;
}

export function SectionHeader({ title, description }: SectionHeaderProps) {
  return (
    <div className="max-w-2xl">
      <h2 className="text-4xl leading-[1.08] font-bold tracking-[-0.03em] text-fg sm:text-6xl">{title}</h2>
      {description && <p className="mt-5 text-lg leading-relaxed text-fg/75">{description}</p>}
    </div>
  );
}

const button =
  "inline-flex items-center justify-center rounded-md px-6 py-3.5 font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50";

export const primaryButton = `${button} bg-accent text-on-accent hover:bg-accent-light`;

export const outlineButton = `${button} border border-fg/35 bg-page text-fg hover:border-fg`;

export const inputClass =
  "w-full rounded-md border border-fg/35 bg-page px-3.5 py-3 text-base text-fg outline-none transition-colors placeholder:text-fg/55 focus:border-accent focus:ring-1 focus:ring-accent";

export const textLink =
  "font-medium text-fg underline decoration-fg/40 underline-offset-4 transition-colors hover:decoration-fg";

export const bulletList = "list-disc space-y-1.5 pl-4 leading-relaxed text-fg/80 marker:text-accent";
