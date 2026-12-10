import { Fragment } from "react";

/**
 * Renders copy that may contain [[FACT: ...]] style placeholders and *italic* emphasis.
 * Placeholders show as highlighted marks on previews; a launched build refuses to ship them.
 */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\[\[[^\]]+\]\]|\*[^*]+\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("[[")) {
          return (
            <mark key={i} className="ph" title="Placeholder: confirm before launch">
              {part.slice(2, -2)}
            </mark>
          );
        }
        if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
          return <em key={i} className="italic">{part.slice(1, -1)}</em>;
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

export const isPlaceholder = (s: string) => /^\[\[[^\]]+\]\]$/.test(s.trim());
