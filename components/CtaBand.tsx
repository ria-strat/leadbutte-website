import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Contours } from "@/components/PageHeader";
import { Rich } from "@/lib/rich";

export function CtaBand({ title, body, actions }: { title: string; body?: string; actions: { label: string; href: string }[] }) {
  return (
    <section className="relative overflow-hidden bg-navy-deep text-paper">
      <Contours className="text-paper/[0.06]" />
      <Container className="relative grid gap-10 py-20 sm:py-24 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <h2 className="text-4xl font-medium leading-[1.05] tracking-tight text-paper sm:text-5xl"><Rich text={title} /></h2>
          {body && <p className="mt-5 max-w-prose text-lg text-paper/80"><Rich text={body} /></p>}
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
          {actions.map((a, i) => (
            <Button key={a.href + a.label} href={a.href} variant={i === 0 ? "light" : "secondary"} className={i === 0 ? "" : "border-paper/40 text-paper hover:border-paper hover:bg-paper hover:text-ink"}>
              {a.label}
            </Button>
          ))}
        </div>
      </Container>
    </section>
  );
}
