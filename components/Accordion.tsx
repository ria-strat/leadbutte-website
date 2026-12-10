import { Rich } from "@/lib/rich";

export function Accordion({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-ink/15 border-y border-ink/15">
      {items.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-heading text-xl sm:text-2xl [&::-webkit-details-marker]:hidden">
            {item.q}
            <span aria-hidden className="relative h-4 w-4 shrink-0">
              <span className="absolute left-0 top-1/2 h-[1.5px] w-4 -translate-y-1/2 bg-ink" />
              <span className="absolute left-1/2 top-0 h-4 w-[1.5px] -translate-x-1/2 bg-ink transition-transform duration-300 group-open:rotate-90 group-open:opacity-0" />
            </span>
          </summary>
          <p className="max-w-prose pb-7 text-lg leading-relaxed text-ink/75"><Rich text={item.a} /></p>
        </details>
      ))}
    </div>
  );
}
