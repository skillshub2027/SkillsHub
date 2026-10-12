import { img } from "@/lib/media";
import type { GalleryImage } from "./types";

/**
 * Photos of the academy, shown on the Campus page.
 *
 * These are temporary stock photographs standing in for real photos of the
 * space. Replace them in the admin (Campus › Gallery).
 *
 * The mosaic repeats every eight photos: large, tall, small, small, tall,
 * wide, tall, wide. Photos are cropped to fit, so any order works.
 */
export const gallery: GalleryImage[] = [
  { id: "g-01", image: img("gallery/gallery-01.jpg"), caption: "Classrooms" },
  { id: "g-02", image: img("gallery/gallery-02.jpg"), caption: "Equipped desks" },
  { id: "g-03", image: img("gallery/gallery-03.jpg"), caption: "Teaching spaces" },
  { id: "g-04", image: img("gallery/gallery-04.jpg"), caption: "Workshop tables" },
  { id: "g-08", image: img("gallery/gallery-08.jpg"), caption: "Quiet corners" },
  { id: "g-06", image: img("gallery/gallery-06.jpg"), caption: "Shared screens" },
  { id: "g-07", image: img("gallery/gallery-07.jpg"), caption: "The lounge" },
];
