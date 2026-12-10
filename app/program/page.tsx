import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { Photo } from "@/components/Photo";
import { photos } from "@/content/photos";
import { ProgramTimeline } from "@/components/ProgramTimeline";
import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";
import { program } from "@/content/program";
import { Rich } from "@/lib/rich";

export const metadata: Metadata = {
  title: "The program",
  description: "Ten months, one county: how the LEADButte cohort year works, who it's for, and what it costs."
};

export default function ProgramPage() {
  const { header, stages, explore, practice, fit, cost } = program;
  return (
    <>
      <PageHeader label={header.label} title={header.title} subhead={header.subhead} />

      <section className="pt-16">
        <Container>
          <Photo photo={photos.retreat} ratio="aspect-[16/9] sm:aspect-[21/9]" sizes="100vw" priority caption="The opening retreat. Trust gets built here, before the monthly sessions begin." />
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container>
          <SectionHead index="01" label="How the year works" title="From retreat to graduation." />
          <div className="mt-14"><ProgramTimeline stages={stages} /></div>
        </Container>
      </section>

      <section className="border-t border-ink/10 bg-bone/50 py-20 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHead index="02" label={explore.label} title={explore.title} intro={explore.intro} />
          </Reveal>
          <Reveal className="lg:col-span-6 lg:col-start-7" delay={100}>
            <ol className="columns-1 gap-10 sm:columns-2">
              {explore.topics.map((t, i) => (
                <li key={t} className="mb-1 flex break-inside-avoid items-baseline gap-4 border-b border-ink/15 py-4">
                  <span className="w-6 font-heading text-sm italic text-gold-deep">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-heading text-xl">{t}</span>
                </li>
              ))}
            </ol>
          </Reveal>
          <div className="grid grid-cols-3 gap-3 sm:gap-5 lg:col-span-12">
            <Photo photo={photos.dayHealth} ratio="aspect-[4/5]" sizes="33vw" />
            <Photo photo={photos.dayEducation} ratio="aspect-[4/5]" sizes="33vw" />
            <Photo photo={photos.lounge} ratio="aspect-[4/5]" sizes="33vw" />
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-ink py-20 text-paper sm:py-24">
        <Container>
          <p className="label text-paper/60">{practice.label}</p>
          <ul className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
            {practice.items.map((p) => (
              <li key={p} className="font-heading text-3xl text-paper sm:text-4xl"><Rich text={p} /></li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5"><SectionHead index="03" label={fit.label} title={fit.title} /></Reveal>
          <Reveal className="space-y-6 text-lg leading-relaxed text-ink/80 lg:col-span-6 lg:col-start-7 lg:pt-14" delay={100}>
            {fit.body.map((p, i) => <p key={i}><Rich text={p} /></p>)}
          </Reveal>
        </Container>
      </section>

      <section className="border-t border-ink/10 py-20 sm:py-24">
        <Container>
          <SectionHead index="04" label={cost.label} title="What it takes." />
          <dl className="mt-12 border-t border-ink/15">
            {cost.rows.map((r) => (
              <div key={r.term} className="grid gap-3 border-b border-ink/15 py-7 sm:grid-cols-12">
                <dt className="font-heading text-2xl sm:col-span-3">{r.term}</dt>
                <dd className="max-w-prose text-lg leading-relaxed text-ink/75 sm:col-span-8 sm:col-start-5"><Rich text={r.detail} /></dd>
              </div>
            ))}
          </dl>
          <div className="mt-12 flex flex-wrap gap-3">
            <Button href="/apply">Join the interest list</Button>
            <Button href="/partner#employers" variant="secondary">For employers</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
