import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { SignupForm } from "@/components/Forms";
import { Rich } from "@/lib/rich";
import { nav, site } from "@/site.config";

export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <Container className="grid gap-14 py-16 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-5">
          <Image src="/brand/logo-wordmark-white.png" alt="LEADButte" width={1456} height={300} className="h-10 w-auto" />
          <p className="label mt-5 text-gold">Collaborative leadership for a thriving Butte County</p>
          <div className="mt-10 max-w-md">
            <h2 className="font-heading text-xl text-paper">Stay in the loop.</h2>
            <p className="mt-2 text-sm text-paper/70">Cohort news, open workshops and ways to get involved. A few emails a year.</p>
            <SignupForm />
          </div>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 text-sm lg:col-span-4 lg:col-start-7">
          <ul className="space-y-3">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-paper/80 transition-colors hover:text-gold">{item.label}</Link>
              </li>
            ))}
          </ul>
          <ul className="space-y-3">
            <li><Link href="/events" className="text-paper/80 hover:text-gold">Events</Link></li>
            <li><Link href="/contact" className="text-paper/80 hover:text-gold">Contact</Link></li>
            {site.social.map((s) => (
              <li key={s.label}>
                {s.href.startsWith("[[") ? (
                  <span className="text-paper/50" title="Link not set yet">{s.label}</span>
                ) : (
                  <a href={s.href} className="text-paper/80 hover:text-gold" rel="noopener">{s.label}</a>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="text-sm lg:col-span-2">
          <p className="label text-paper/50">Contact</p>
          <a href={`mailto:${site.email}`} className="mt-3 block text-paper/85 hover:text-gold">{site.email}</a>
        </div>
      </Container>
      <div className="border-t border-paper/10">
        <Container className="flex flex-col gap-2 py-6 text-xs text-paper/55 sm:flex-row sm:justify-between">
          <p>
            LEADButte is a program of <Rich text={site.fiscalSponsor} /> ({site.fiscalSponsorShort}), a 501(c)(3) nonprofit.
          </p>
          <p>© {new Date().getFullYear()} LEADButte</p>
        </Container>
      </div>
    </footer>
  );
}
