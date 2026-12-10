import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "light";

const styles: Record<Variant, string> = {
  primary: "bg-ink text-paper hover:bg-oak",
  secondary: "border border-ink/30 text-ink hover:border-ink hover:bg-ink hover:text-paper",
  light: "bg-paper text-ink hover:bg-straw"
};

export function Button({
  href,
  children,
  variant = "primary",
  className = ""
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  const external = href.startsWith("http") || href.startsWith("mailto:");
  const cls = `group inline-flex min-h-[48px] items-center justify-center gap-3 rounded-[3px] px-6 py-3 text-[0.95rem] font-semibold transition-colors duration-200 ${styles[variant]} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      <span aria-hidden className="transition-transform duration-200 ease-out group-hover:translate-x-1">→</span>
    </>
  );
  if (href.startsWith("[[")) {
    return (
      <span className={`${cls} cursor-not-allowed opacity-80`} title="Link not set yet">
        {inner}
      </span>
    );
  }
  return external ? (
    <a href={href} className={cls}>{inner}</a>
  ) : (
    <Link href={href} className={cls}>{inner}</Link>
  );
}
