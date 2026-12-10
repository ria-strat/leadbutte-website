import type { Metadata } from "next";
import { Accordion } from "@/components/Accordion";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { CopyLetter } from "@/components/CopyLetter";
import { InterestForm } from "@/components/Forms";
import { PageHeader } from "@/components/PageHeader";
import { SectionHead } from "@/components/SectionHead";
import { apply } from "@/content/apply";
import { Rich } from "@/lib/rich";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: "Apply",
  description: "Applications for the 2027–28 LEADButte cohort open in April 2027. Join the interest list."
};

export default function ApplyPage() {
  const state = site.applicationsOpen ? apply.open : apply.interest;
  return (
    <>
      <PageHeader label={state.label} title={state.title} subhead={state.subhead}>
        {site.applicationsOpen && <Button href={site.applicationUrl}>{apply.open.cta}</Button>}
      </PageHeader>

      <section className="py-20 sm:py-24">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div id="interest" className="scroll-mt-28 lg:col-span-7">
            <h2 className="text-3xl font-medium sm:text-4xl">{site.applicationsOpen ? "Questions first? Get in touch." : "Join the interest list."}</h2>
            <div className="mt-10"><InterestForm /></div>
          </div>
          <aside className="lg:col-span-4 lg:col-start-9">
            <p className="label">Timeline</p>
            <ol className="mt-5 border-l border-ink/20">
              {apply.timeline.map((t) => (
                <li key={t.what} className="relative pb-7 pl-7 last:pb-0">
                  <span aria-hidden className="absolute -left-[5px] top-1.5 h-[9px] w-[9px] rounded-full bg-navy" />
                  <p className="text-sm text-stone"><Rich text={t.when} /></p>
                  <p className="font-heading text-xl">{t.what}</p>
                </li>
              ))}
            </ol>
          </aside>
        </Container>
      </section>

      <section className="border-t border-ink/10 bg-bone/50 py-20 sm:py-24">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead index="01" label="Cost" title={apply.paying.title} />
            {apply.paying.body.map((p, i) => <p key={i} className="mt-6 text-lg leading-relaxed text-ink/75"><Rich text={p} /></p>)}
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <h3 className="text-2xl font-medium">{apply.employerNote.title}</h3>
            <p className="mb-6 mt-3 text-ink/75">{apply.employerNote.intro}</p>
            <CopyLetter text={apply.employerNote.letter} />
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4"><SectionHead index="02" label="Questions" title="Before you apply." /></div>
          <div className="lg:col-span-7 lg:col-start-6"><Accordion items={apply.faq} /></div>
        </Container>
      </section>
    </>
  );
}
