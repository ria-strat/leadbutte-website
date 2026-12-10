import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { Photo } from "@/components/Photo";
import { photos } from "@/content/photos";
import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";
import { about } from "@/content/about";
import { Rich } from "@/lib/rich";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: "About",
  description: "LEADButte's story, its fiscal home at ARCH, and the Advisory Team that guides it."
};

export default function AboutPage() {
  return (
    <>
      <PageHeader label={about.header.label} title={about.header.title} />

      <section className="pt-16">
        <Container>
          <Photo photo={photos.groupOutdoor} ratio="aspect-[16/9] sm:aspect-[21/9]" sizes="100vw" priority />
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4"><SectionHead index="01" label="Our story" title="Where it came from." /></div>
          <Reveal className="space-y-6 text-lg leading-relaxed text-ink/80 lg:col-span-7 lg:col-start-6 lg:pt-14">
            {about.story.map((p, i) => <p key={i}><Rich text={p} /></p>)}
            <p className="border-l-2 border-gold pl-6 font-heading text-xl italic text-ink/80"><Rich text={about.regional} /></p>
          </Reveal>
        </Container>
      </section>

      <section className="border-t border-ink/10 bg-bone/50 py-20 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4"><SectionHead index="02" label="How we're run" title="Local leaders, a nonprofit home." /></div>
          <p className="text-lg leading-relaxed text-ink/80 lg:col-span-7 lg:col-start-6 lg:pt-14"><Rich text={about.governance} /></p>
        </Container>
      </section>

      <section id="team" className="scroll-mt-24 py-20 sm:py-24">
        <Container>
          <SectionHead index="03" label="Advisory Team" title="The people guiding LEADButte." />
          <p className="mt-6 text-sm"><Rich text={about.teamNote} /></p>
          <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
            {about.team.map((m, i) => (
              <li key={i}>
                {m.photo ? (
                  <div className="relative aspect-square overflow-hidden bg-bone">
                    <Image src={m.photo} alt="" fill sizes="(min-width: 1024px) 20vw, 50vw" className="object-cover grayscale transition duration-500 hover:grayscale-0" />
                  </div>
                ) : (
                  <div className="photo-slot aspect-square" aria-hidden />
                )}
                <p className="mt-4 font-heading text-xl"><Rich text={m.name} /></p>
                <p className="text-sm text-stone"><Rich text={m.title} /></p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-t border-ink/10 py-16">
        <Container className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <p className="font-heading text-2xl">Questions? <a href={`mailto:${site.email}`} className="link-underline text-navy">{site.email}</a></p>
          <Button href="/contact">Contact us</Button>
        </Container>
      </section>
    </>
  );
}
