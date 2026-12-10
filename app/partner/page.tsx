import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { partner } from "@/content/partner";
import { Rich } from "@/lib/rich";

export const metadata: Metadata = {
  title: "Partner & invest",
  description: "Sponsor a seat, fund the cohort, or write LEADButte into your initiative as its leadership development partner."
};

export default function PartnerPage() {
  return (
    <>
      <PageHeader label={partner.header.label} title={partner.header.title} subhead={partner.header.subhead}>
        <nav aria-label="On this page" className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
          {partner.audiences.map((a) => (
            <a key={a.id} href={`#${a.id}`} className="link-underline text-navy">{a.label}</a>
          ))}
        </nav>
      </PageHeader>

      {partner.audiences.map((a, i) => (
        <section key={a.id} id={a.id} className={`scroll-mt-24 py-20 sm:py-24 ${i % 2 === 1 ? "bg-bone/50" : ""} ${i > 0 ? "border-t border-ink/10" : ""}`}>
          <Container className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <p className="font-heading text-lg italic text-gold-deep">{String(i + 1).padStart(2, "0")}</p>
              <p className="label mt-3">{a.label}</p>
              <p className="mt-3 text-sm text-stone">{a.who}</p>
            </Reveal>
            <Reveal className="lg:col-span-7 lg:col-start-6" delay={100}>
              <h2 className="text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl">{a.title}</h2>
              <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink/80">
                {a.body.map((p, j) => <p key={j}><Rich text={p} /></p>)}
              </div>
              {"quote" in a && a.quote && (
                <blockquote className="mt-8 border-l-2 border-gold pl-6 font-heading text-xl italic text-ink/80"><Rich text={a.quote} /></blockquote>
              )}
              <div className="mt-10"><Button href={a.cta.href}>{a.cta.label}</Button></div>
            </Reveal>
          </Container>
        </section>
      ))}

      <section className="bg-gold-pale/60 py-20 sm:py-24">
        <Container className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="text-4xl font-medium tracking-tight sm:text-5xl">{partner.scholarship.title}</h2>
            <p className="mt-5 max-w-prose text-lg text-ink/80">{partner.scholarship.body}</p>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:text-right">
            <Button href={partner.scholarship.cta.href}>{partner.scholarship.cta.label}</Button>
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <p className="label">{partner.sponsors.label}</p>
          <ul className="mt-8 flex flex-wrap items-center gap-x-14 gap-y-8">
            {partner.sponsors.logos.map((l) => (
              <li key={l.name}>
                <Image src={l.src} alt={l.name} width={l.width} height={l.height} className="h-14 w-auto object-contain opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0" />
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm"><Rich text={partner.sponsors.note} /></p>
        </Container>
      </section>
    </>
  );
}
