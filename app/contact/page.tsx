import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { site } from "@/site.config";

export const metadata: Metadata = { title: "Contact", description: "Get in touch with LEADButte." };

export default function ContactPage() {
  return (
    <>
      <PageHeader label="Contact" title="Let's talk." subhead="Whether you want to apply, sponsor a seat, partner or just learn more, email us and a member of the team will get back to you." />
      <section className="py-20">
        <Container>
          <a href={`mailto:${site.email}`} className="link-underline font-heading text-4xl text-navy sm:text-6xl">{site.email}</a>
        </Container>
      </section>
    </>
  );
}
