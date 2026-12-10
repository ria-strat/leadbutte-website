"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Container } from "@/components/Container";
import { nav } from "@/site.config";

export function Nav({ ctaLabel }: { ctaLabel: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-40 transition-colors duration-300 ${scrolled || open ? "border-b border-ink/10 bg-paper/95 backdrop-blur" : "border-b border-transparent bg-paper"}`}>
      <Container className="flex h-[72px] items-center justify-between gap-6">
        <Link href="/" className="flex items-baseline gap-2" aria-label="LEADButte home">
          <span className="font-heading text-[1.6rem] font-semibold leading-none tracking-tight">
            LEAD<span className="italic font-normal text-oak">Butte</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative py-2 text-[0.95rem] font-medium transition-colors hover:text-oak ${active ? "text-oak" : "text-ink/80"}`}
              >
                {item.label}
                <span className={`absolute -bottom-0.5 left-0 h-[2px] bg-straw transition-all duration-300 ease-out ${active ? "w-full" : "w-0"}`} />
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Link href="/apply" className="inline-flex min-h-[44px] items-center rounded-[3px] bg-ink px-5 text-sm font-semibold text-paper transition-colors hover:bg-oak">
            {ctaLabel}
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
          <span aria-hidden className="flex w-5 flex-col gap-[5px]">
            <span className={`h-[1.5px] bg-ink transition-transform ${open ? "translate-y-[3.25px] rotate-45" : ""}`} />
            <span className={`h-[1.5px] bg-ink transition-transform ${open ? "-translate-y-[3.25px] -rotate-45" : ""}`} />
          </span>
        </button>
      </Container>

      {open && (
        <div id="mobile-nav" className="border-t border-ink/10 bg-paper lg:hidden">
          <Container className="py-6">
            <ul className="divide-y divide-ink/10">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="flex items-center justify-between py-4 font-heading text-2xl">
                    {item.label}
                    <span aria-hidden className="text-base text-stone">→</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/apply" className="mt-6 flex min-h-[48px] items-center justify-center rounded-[3px] bg-ink font-semibold text-paper">
              {ctaLabel}
            </Link>
          </Container>
        </div>
      )}
    </header>
  );
}
