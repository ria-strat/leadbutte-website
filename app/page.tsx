import Link from "next/link";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Contours } from "@/components/PageHeader";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";
import { home } from "@/content/home";
import { photos } from "@/content/photos";
import { Rich } from "@/lib/rich";
import { site } from "@/site.config";

export default function HomePage() {
  const { hero, why, does, stats, testimonial, who, ways } = home;
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <Contours />
        <Container className="relative grid gap-12 pb-20 pt-14 sm:pt-20 lg:grid-cols-12 lg:gap-10 lg:pb-28 lg:pt-24">
          <div className="lg:col-span-7">
            <p className="label mb-7">{hero.label}</p>
            <h1 className="text-[2.75rem] font-medium leading-[1.0] tracking-[-0.02em] sm:text-7xl lg:text-[5.4rem]">
              <Rich text={hero.title} />
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink/75 sm:text-xl">{hero.subhead}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href={hero.primary.href}>{hero.primary.label}</Button>
              <Button href={hero.secondary.href} variant="secondary">{hero.secondary.label}</Button>
            </div>
          </div>
          <div className="lg:col-span-5 lg:pt-6">
            <Photo photo={photos.dayBehavioral} ratio="aspect-[4/5]" priority sizes="(min-width: 1024px) 34vw, 100vw" />
            <div className="mt-6 border-t border-ink/15 pt-4">
              <p className="label">{hero.placesCaption}</p>
              <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-heading text-lg leading-relaxed text-ink/70">
                {hero.places.map((p, i) => (
                  <li key={p} className="whitespace-nowrap">
                    {p}
                    {i < hero.places.length - 1 && <span aria-hidden className="ml-3 text-gold-deep">·</span>}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Why it matters */}
      <section className="border-t border-ink/10 py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHead index="01" label={why.label} title={why.title} />
          </Reveal>
          <Reveal className="space-y-6 text-lg leading-relaxed text-ink/80 lg:col-span-6 lg:col-start-7 lg:pt-12" delay={120}>
            {why.body.map((p, i) => (
              <p key={i}>
                <Rich text={p} />
              </p>
            ))}
            <Link href={why.link.href} className="link-underline inline-block pt-2 font-semibold text-navy">
              {why.link.label} →
            </Link>
          </Reveal>
        </Container>
      </section>

      {/* Photo band */}
      <section aria-label="A LEADButte day session">
        <Container>
          <Reveal>
            <Photo photo={photos.conversation} ratio="aspect-[16/9] sm:aspect-[21/9]" sizes="100vw" caption="A monthly day session. Every month the cohort meets somewhere new in the county." />
          </Reveal>
        </Container>
        <div className="h-20 sm:h-28" />
      </section>

      {/* What LEADButte does */}
      <section className="relative overflow-hidden bg-navy-deep py-20 text-paper sm:py-28">
        <Contours className="text-paper/[0.05]" />
        <Container className="relative">
          <Reveal><SectionHead index="02" label={does.label} title={does.title} light /></Reveal>
          <ol className="mt-16 grid gap-px bg-paper/15 sm:grid-cols-3">
            {does.items.map((item, i) => (
              <li key={item.title} className="bg-navy-deep pr-8 pt-8 sm:pl-8 sm:first:pl-0">
                <Reveal delay={i * 120}>
                  <span className="font-heading text-5xl italic text-gold">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-6 text-2xl font-medium text-paper">{item.title}</h3>
                  <p className="mt-4 leading-relaxed text-paper/75">{item.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Stats */}
      <section className="border-b border-ink/10 bg-bone/50">
        <Container>
          <dl className="grid grid-cols-2 divide-ink/15 lg:grid-cols-4 lg:divide-x">
            {stats.map((s, i) => (
              <div key={s.label} className={`py-10 ${i % 2 === 1 ? "pl-6" : ""} lg:px-8 lg:first:pl-0`}>
                <dt className="label">{s.label}</dt>
                <dd className={`mt-3 font-heading font-medium tracking-tight text-navy ${s.value.includes("[[") ? "text-base" : "text-5xl sm:text-6xl"}`}>
                  <Rich text={s.value} />
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Testimonial */}
      <section className="py-20 sm:py-28">
        <Container className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-9 lg:col-start-2">
            <span aria-hidden className="block font-heading text-8xl leading-none text-gold">“</span>
            <blockquote className="-mt-6 font-heading text-3xl font-normal leading-snug sm:text-4xl">
              <Rich text={testimonial.quote} />
            </blockquote>
            <p className="mt-8 text-sm">
              <span className="font-semibold"><Rich text={testimonial.name} /></span>
              <span className="text-stone"> · <Rich text={testimonial.role} /></span>
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Who it's for */}
      <section className="border-t border-ink/10 py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <SectionHead index="03" label={who.label} title={who.title} intro={who.body} />
            <div className="mt-10"><Button href={who.cta.href} variant="secondary">{who.cta.label}</Button></div>
          </Reveal>
          <Reveal className="lg:col-span-5 lg:col-start-8" delay={120}>
            <p className="label mb-4">Participants come from</p>
            <ul className="border-t border-ink/15">
              {who.sectors.map((s) => (
                <li key={s} className="group flex items-center justify-between border-b border-ink/15 py-4 font-heading text-2xl transition-colors hover:text-navy">
                  {s}
                  <span aria-hidden className="h-2 w-2 rounded-full bg-ink/15 transition-colors group-hover:bg-gold" />
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      {/* Ways in */}
      <section className="bg-bone/60 py-20 sm:py-28">
        <Container>
          <Reveal><SectionHead index="04" label={ways.label} title={ways.title} /></Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {ways.items.map((w, i) => (
              <Reveal key={w.title} delay={i * 100}>
                <Link href={w.cta.href} className="group flex h-full flex-col justify-between border border-ink/15 bg-paper p-8 transition-colors duration-200 hover:border-navy">
                  <div>
                    <h3 className="text-3xl font-medium">{w.title}</h3>
                    <p className="mt-4 leading-relaxed text-ink/75">{w.body}</p>
                  </div>
                  <span className="mt-10 inline-flex items-center gap-2 font-semibold text-navy">
                    {w.cta.label}
                    <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
          <p className="mt-12 text-sm text-stone">
            LEADButte is a program of <Rich text={site.fiscalSponsor} />, a 501(c)(3) nonprofit.
          </p>
        </Container>
      </section>
    </>
  );
}
