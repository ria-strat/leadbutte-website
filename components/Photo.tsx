import Image from "next/image";

export type PhotoData = { src: string; alt: string; width: number; height: number; position?: string };

/** A photo with an optional caption. Cropping is done with object-cover inside a fixed ratio. */
export function Photo({
  photo,
  ratio = "aspect-[4/5]",
  className = "",
  caption,
  priority = false,
  sizes = "(min-width: 1024px) 40vw, 100vw"
}: {
  photo: PhotoData;
  ratio?: string;
  className?: string;
  caption?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <figure className={className}>
      <div className={`relative overflow-hidden bg-bone ${ratio}`}>
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover"
          style={{ objectPosition: photo.position ?? "center" }}
        />
      </div>
      {caption && <figcaption className="mt-3 text-sm text-stone">{caption}</figcaption>}
    </figure>
  );
}
