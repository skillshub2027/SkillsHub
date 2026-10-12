import { Photo } from "@/components/ui/Photo";
import { Stagger, StaggerItem } from "@/components/ui/motion";
import type { GalleryImage } from "@/content/types";
import { cn } from "@/lib/cn";

// One tile shape per position, repeating every eight photos. Together they
// tile a 4-column grid (2 columns on phones) with no gaps.
const tiles = [
  "col-span-2 md:row-span-2",
  "row-span-2",
  "",
  "",
  "row-span-2",
  "md:col-span-2",
  "md:row-span-2",
  "col-span-2",
];

export function GalleryGrid({ images, className }: { images: GalleryImage[]; className?: string }) {
  return (
    <Stagger
      list
      gap={0.06}
      className={cn(
        "grid grid-flow-dense auto-rows-[9.5rem] grid-cols-2 gap-3 sm:auto-rows-[13rem] md:grid-cols-4 md:gap-4 lg:auto-rows-[15rem]",
        className,
      )}
    >
      {images.map((item, index) => (
        <StaggerItem list key={item.id} className={cn("group relative", tiles[index % tiles.length])}>
          <figure className="on-dark relative h-full overflow-hidden rounded-3xl">
            <Photo
              image={item.image}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="h-full rounded-none"
              imageClassName="transition-transform duration-[900ms] ease-out-quint group-hover:scale-[1.07]"
            />
            <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/85 to-transparent px-4 pb-3.5 pt-12 text-[0.9375rem] font-semibold text-white">
              {item.caption}
            </figcaption>
          </figure>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
