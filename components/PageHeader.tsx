import { Container } from "@/components/Container";
import { Rich } from "@/lib/rich";

export function PageHeader({ label, title, subhead, children }: { label: string; title: string; subhead?: string; children?: React.ReactNode }) {
  return (
    <header className="relative overflow-hidden border-b border-ink/10 pb-16 pt-16 sm:pb-20 sm:pt-24">
      <Contours />
      <Container className="relative">
        <p className="label mb-6">{label}</p>
        <h1 className="max-w-4xl text-[2.6rem] font-medium leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
          <Rich text={title} />
        </h1>
        {subhead && (
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink/75 sm:text-xl">
            <Rich text={subhead} />
          </p>
        )}
        {children && <div className="mt-10">{children}</div>}
      </Container>
    </header>
  );
}

/** Faint contour lines, a nod to the foothills that frame the valley. */
export function Contours({ className = "" }: { className?: string }) {
  const lines = Array.from({ length: 9 }, (_, i) => i);
  return (
    <svg aria-hidden className={`pointer-events-none absolute -right-40 top-0 h-full w-[70rem] text-ink/[0.07] ${className}`} viewBox="0 0 1100 600" fill="none" preserveAspectRatio="xMaxYMid slice">
      {lines.map((i) => (
        <path
          key={i}
          d={`M ${-40 + i * 6} ${560 - i * 52} C ${220 + i * 12} ${470 - i * 58}, ${380 - i * 4} ${640 - i * 66}, ${640 + i * 8} ${470 - i * 50} S ${980 - i * 10} ${300 - i * 44}, ${1160} ${330 - i * 48}`}
          stroke="currentColor"
          strokeWidth="1.2"
        />
      ))}
    </svg>
  );
}
