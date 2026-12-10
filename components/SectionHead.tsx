import { Rich } from "@/lib/rich";

export function SectionHead({ index, label, title, intro, light = false }: { index?: string; label: string; title: string; intro?: string; light?: boolean }) {
  return (
    <div className="max-w-3xl">
      <p className={`label mb-5 flex items-center gap-3 ${light ? "text-paper/70" : ""}`}>
        {index && <span className={`font-heading text-sm normal-case tracking-normal ${light ? "text-gold" : "text-gold-deep"}`}>{index}</span>}
        <span className={`h-px w-8 ${light ? "bg-paper/40" : "bg-ink/30"}`} />
        {label}
      </p>
      <h2 className={`text-[2.1rem] font-medium leading-[1.08] tracking-tight sm:text-5xl ${light ? "text-paper" : ""}`}>
        <Rich text={title} />
      </h2>
      {intro && (
        <p className={`mt-6 max-w-prose text-lg leading-relaxed ${light ? "text-paper/80" : "text-ink/75"}`}>
          <Rich text={intro} />
        </p>
      )}
    </div>
  );
}
