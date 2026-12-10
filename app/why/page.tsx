import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { CtaBand } from "@/components/CtaBand";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";
import { why } from "@/content/why";
import { Rich } from "@/lib/rich";

export const metadata: Metadata = {
  title: "Why leadership",
  description: "Why building leadership capacity is necessary for a thriving economy and a thriving community in Butte County."
};

export default function WhyPage() {
  return (
    <>
      <PageHeader label={why.header.label} title={why.header.title} subhead={why.header.subhead} />

      {why.sections.map((s, i) => (
        <section key={s.index} className={`py-20 sm:py-24 ${i > 0 ? "border-t border-ink/10" : ""}`}>
          <Container className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="lg:sticky lg:top-28"><SectionHead index={s.index} label={s.label} title={s.title} /></div>
            </Reveal>
            <Reveal className="space-y-6 text-lg leading-relaxed text-ink/80 lg:col-span-6 lg:col-start-7 lg:pt-14" delay={100}>
              {s.body.map((p, j) => <p key={j}><Rich text={p} /></p>)}
            </Reveal>
          </Container>
        </section>
      ))}

      <section className="bg-bone/60 py-20 sm:py-28">
        <Container>
          <Reveal><SectionHead label={why.outcomes.label} title={why.outcomes.title} /></Reveal>
          <ol className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-2">
            {why.outcomes.items.map((o, i) => (
              <li key={o.title}>
                <Reveal delay={(i % 2) * 100} className="border-t-2 border-navy pt-6">
                  <p className="font-heading text-lg italic text-gold-deep">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 text-3xl font-medium">{o.title}</h3>
                  <p className="mt-3 max-w-prose text-lg leading-relaxed text-ink/75">{o.body}</p>
                  <p className="mt-5 text-sm text-stone"><Rich text={o.proof} /></p>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <CtaBand title={why.cta.title} actions={why.cta.actions} />
    </>
  );
}
