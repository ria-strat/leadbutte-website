import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { CtaBand } from "@/components/CtaBand";
import { PageHeader } from "@/components/PageHeader";
import { Photo } from "@/components/Photo";
import { photos } from "@/content/photos";
import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";
import { impact } from "@/content/impact";
import { Rich } from "@/lib/rich";

export const metadata: Metadata = {
  title: "Alumni & impact",
  description: "What changes when leaders across Butte County know each other: outcomes, stories and the alumni network."
};

export default function ImpactPage() {
  return (
    <>
      <PageHeader label={impact.header.label} title={impact.header.title} subhead={impact.header.subhead} />

      <section className="pt-16">
        <Container className="grid gap-4 sm:grid-cols-12">
          <Photo photo={photos.cohortGroup} ratio="aspect-[4/3]" className="sm:col-span-7" sizes="(min-width: 640px) 58vw, 100vw" priority />
          <Photo photo={photos.graduation} ratio="aspect-[4/3]" className="sm:col-span-5 sm:mt-16" sizes="(min-width: 640px) 42vw, 100vw" />
        </Container>
        <div className="h-16" />
      </section>

      <section className="border-b border-ink/10 bg-bone/50">
        <Container>
          <dl className="grid gap-px bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
            {impact.outcomes.map((o) => (
              <div key={o.label} className="bg-bone/95 py-10 sm:px-6 lg:first:pl-0">
                <dd className={`font-heading text-navy ${o.value.includes("[[") ? "text-base" : "text-4xl"}`}><Rich text={o.value} /></dd>
                <dt className="mt-3 text-ink/75">{o.label}</dt>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container>
          <SectionHead index="01" label="Stories" title="What they did differently." />
          <div className="mt-14 grid gap-14 md:grid-cols-2">
            {impact.stories.map((s, i) => (
              <Reveal key={i} delay={i * 100} className="border-t-2 border-navy pt-6">
                <p className="text-lg leading-relaxed text-ink/80"><Rich text={s.body} /></p>
                <p className="mt-6 text-sm"><span className="font-semibold"><Rich text={s.name} /></span> <span className="text-stone">· <Rich text={s.role} /></span></p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-ink/10 py-20 sm:py-24">
        <Container>
          <SectionHead index="02" label="Alumni" title="The classes so far." />
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {impact.classes.map((c) => (
              <div key={c.year}>
                <p className="font-heading text-5xl text-navy">{c.year}</p>
                <p className="label mt-2">Class of {c.year}</p>
                <ul className="mt-5 space-y-2 text-ink/80">
                  {c.members.map((m) => <li key={m}><Rich text={m} /></li>)}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand title={impact.alumniCta.title} body={impact.alumniCta.body} actions={impact.alumniCta.actions} />
    </>
  );
}
