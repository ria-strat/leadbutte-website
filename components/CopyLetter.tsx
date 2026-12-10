"use client";

import { useState } from "react";

export function CopyLetter({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="border border-ink/15 bg-paper">
      <p className="p-6 font-heading text-lg leading-relaxed text-ink/85 sm:p-8">{text}</p>
      <div className="flex items-center justify-between border-t border-ink/15 px-6 py-3 sm:px-8">
        <span className="label">Note to your supervisor</span>
        <button
          type="button"
          onClick={async () => {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          }}
          className="min-h-[44px] text-sm font-semibold text-navy hover:text-ink"
        >
          <span aria-live="polite">{copied ? "Copied" : "Copy note"}</span>
        </button>
      </div>
    </div>
  );
}
