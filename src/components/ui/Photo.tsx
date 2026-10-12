import Image from "next/image";
import type { ImageRef } from "@/content/types";
import { cn } from "@/lib/cn";

interface PhotoProps {
  image: ImageRef;
  /** Tailwind classes that give the frame its size, e.g. "aspect-[4/5]". */
  className?: string;
  imageClassName?: string;
  /** The `sizes` hint for responsive loading. Be honest about rendered width. */
  sizes: string;
  priority?: boolean;
  /** Pass "" for decorative images that add nothing for screen-reader users. */
  alt?: string;
  /** Legacy prop from the first design; accepted and ignored. */
  slope?: "rise" | "fall";
}

/**
 * Every photograph on the site goes through this frame: it reserves the space
 * (no layout shift), rounds the corners and shows a quiet tint while loading.
 * Override the radius by passing a `rounded-*` class.
 */
export function Photo({ image, className, imageClassName, sizes, priority, alt }: PhotoProps) {
  return (
    <div className={cn("relative overflow-hidden rounded-3xl bg-chalk-deep", className)}>
      <Image
        src={image.src}
        alt={alt ?? image.alt}
        fill
        sizes={sizes}
        priority={priority}
        className={cn("object-cover", imageClassName)}
      />
    </div>
  );
}
