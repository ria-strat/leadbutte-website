import { Rich } from "@/lib/rich";

/** Stands in for a photo until the real one is chosen. The brief tells the photographer what to shoot. */
export function PhotoSlot({ brief, className = "", ratio = "aspect-[4/5]" }: { brief: string; className?: string; ratio?: string }) {
  return (
    <figure className={`photo-slot relative flex ${ratio} items-end overflow-hidden ${className}`} aria-hidden>
      <figcaption className="m-4 max-w-[28ch] text-sm leading-snug text-stone">
        <span className="label mb-1 block text-[0.65rem]">Photo</span>
        <Rich text={brief} />
      </figcaption>
    </figure>
  );
}
