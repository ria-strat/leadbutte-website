"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/site.config";

type Status = "idle" | "sending" | "done" | "error";

async function submit(kind: string, form: HTMLFormElement) {
  const data = Object.fromEntries(new FormData(form).entries());
  const res = await fetch("/api/interest", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ kind, ...data })
  });
  if (!res.ok) throw new Error(String(res.status));
}

function useSubmit(kind: string) {
  const [status, setStatus] = useState<Status>("idle");
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await submit(kind, e.currentTarget);
      setStatus("done");
    } catch {
      setStatus("error");
    }
  };
  return { status, onSubmit };
}

const field =
  "mt-2 block w-full rounded-[3px] border border-ink/25 bg-paper px-4 py-3 text-base text-ink placeholder:text-stone/70 transition-colors focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/20";

function ErrorNote() {
  return (
    <p role="alert" className="text-sm text-gold-deep">
      That didn&apos;t go through. Please email <a className="underline" href={`mailto:${site.email}`}>{site.email}</a> and we&apos;ll add you.
    </p>
  );
}

export function SignupForm() {
  const { status, onSubmit } = useSubmit("newsletter");
  if (status === "done") return <p className="mt-5 text-gold">Thanks. You&apos;re on the list.</p>;
  return (
    <form onSubmit={onSubmit} className="mt-5 flex flex-col gap-3 sm:flex-row">
      <label htmlFor="signup-email" className="sr-only">Email address</label>
      <input id="signup-email" name="email" type="email" required autoComplete="email" placeholder="you@example.org"
        className="min-h-[48px] flex-1 rounded-[3px] border border-paper/25 bg-transparent px-4 text-paper placeholder:text-paper/45 focus:border-gold focus:outline-none" />
      <button type="submit" disabled={status === "sending"} className="min-h-[48px] rounded-[3px] bg-gold px-5 font-semibold text-ink transition-colors hover:bg-paper disabled:opacity-60">
        {status === "sending" ? "Sending…" : "Sign up"}
      </button>
      {status === "error" && <div className="sm:basis-full"><ErrorNote /></div>}
    </form>
  );
}

export function InterestForm() {
  const { status, onSubmit } = useSubmit("interest");
  const [nominating, setNominating] = useState(false);

  if (status === "done") {
    return (
      <div className="border-l-2 border-navy bg-bone/60 p-8">
        <p className="font-heading text-2xl">You&apos;re on the list.</p>
        <p className="mt-3 text-ink/75">We&apos;ll email you the day applications open, along with info session dates.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-6 sm:grid-cols-2">
      <div>
        <label htmlFor="name" className="text-sm font-semibold">Name</label>
        <input id="name" name="name" required autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="email" className="text-sm font-semibold">Email</label>
        <input id="email" name="email" type="email" required autoComplete="email" className={field} />
      </div>
      <div>
        <label htmlFor="organization" className="text-sm font-semibold">Organization</label>
        <input id="organization" name="organization" autoComplete="organization" className={field} />
      </div>
      <div>
        <label htmlFor="role" className="text-sm font-semibold">Role</label>
        <input id="role" name="role" autoComplete="organization-title" className={field} />
      </div>
      <div>
        <label htmlFor="town" className="text-sm font-semibold">Town</label>
        <input id="town" name="town" autoComplete="address-level2" className={field} />
      </div>
      <div>
        <label htmlFor="heard" className="text-sm font-semibold">How did you hear about us?</label>
        <input id="heard" name="heard" className={field} />
      </div>
      <label className="flex cursor-pointer items-center gap-3 sm:col-span-2">
        <input type="checkbox" name="nominating" checked={nominating} onChange={(e) => setNominating(e.target.checked)} className="h-5 w-5 accent-navy" />
        <span>I&apos;m nominating someone else</span>
      </label>
      {nominating && (
        <>
          <div>
            <label htmlFor="nomineeName" className="text-sm font-semibold">Their name</label>
            <input id="nomineeName" name="nomineeName" required className={field} />
          </div>
          <div>
            <label htmlFor="nomineeEmail" className="text-sm font-semibold">Their email</label>
            <input id="nomineeEmail" name="nomineeEmail" type="email" required className={field} />
          </div>
        </>
      )}
      <div className="flex flex-col gap-4 sm:col-span-2">
        <button type="submit" disabled={status === "sending"} className="inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-[3px] bg-ink px-7 font-semibold text-paper transition-colors hover:bg-navy disabled:opacity-60 sm:w-auto sm:self-start">
          {status === "sending" ? "Sending…" : "Join the interest list"} <span aria-hidden>→</span>
        </button>
        {status === "error" && <ErrorNote />}
      </div>
    </form>
  );
}
