import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { Rich } from "@/lib/rich";

export const metadata: Metadata = { title: "Events", description: "Open workshops, info sessions and LEADButte gatherings." };

const events: { date: string; title: string; place: string; href?: string }[] = [
  { date: "[[FACT: date]]", title: "[[FACT: next info session or open workshop]]", place: "[[FACT: location]]" }
];

export default function EventsPage() {
  return (
    <>
      <PageHeader label="Events" title="Open workshops and info sessions." subhead="Some events are open to anyone. Info sessions for the 2027–28 cohort start in the spring." />
      <section className="py-20">
        <Container>
          <ul className="border-t border-ink/15">
            {events.map((e, i) => (
              <li key={i} className="grid gap-2 border-b border-ink/15 py-7 sm:grid-cols-12">
                <p className="label sm:col-span-3"><Rich text={e.date} /></p>
                <p className="font-heading text-2xl sm:col-span-6"><Rich text={e.title} /></p>
                <p className="text-stone sm:col-span-3"><Rich text={e.place} /></p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
