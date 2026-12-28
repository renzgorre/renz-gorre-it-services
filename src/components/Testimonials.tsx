import type { TestimonialItem } from "@/data/portfolio";

interface TestimonialsProps {
  items: TestimonialItem[];
}

/**
 * Reusable client testimonials section.
 * Conditionally returns `null` when `items` is empty so no placeholder or fake quotes appear live.
 * Populate `TESTIMONIALS` in `src/data/portfolio.ts` once verified client quotes are ready.
 */
export function Testimonials({ items }: TestimonialsProps) {
  if (!items || items.length === 0) return null;

  return (
    <div className="mt-14">
      <h3 className="text-2xl font-bold tracking-[-0.02em] text-fg sm:text-3xl">What clients say</h3>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {items.map((item) => (
          <figure key={item.id} className="flex flex-col justify-between card-white rounded-2xl p-6 sm:p-8">
            <blockquote className="text-base leading-relaxed text-fg sm:text-lg">
              &ldquo;{item.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-6 flex flex-wrap items-baseline justify-between gap-2 border-t border-fg/15 pt-4">
              <div>
                <p className="font-bold text-fg">{item.authorName}</p>
                <p className="text-sm text-fg/75">
                  {item.authorRole}, {item.company}
                </p>
              </div>
              {item.projectLabel && (
                <span className="rounded-full border border-fg/20 px-3 py-1 text-xs font-medium text-fg/80">
                  {item.projectLabel}
                </span>
              )}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
