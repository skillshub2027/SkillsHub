import type { ImageRef } from "@/content/types";
import credits from "@/content/media.json";

interface MediaEntry {
  file: string;
  source: string;
  photographer: string;
  url: string;
  description: string;
  width: number;
  height: number;
  license: string;
  licenseUrl: string;
  attributionRequired: boolean;
  modified?: string;
}

const library = new Map((credits as MediaEntry[]).map((entry) => [entry.file, entry]));

/**
 * Reference a photo in /public/images by its path, e.g. `img("hero/hero-main.jpg")`.
 * Alt text comes from `src/content/media.json` unless you pass your own.
 * To use a real academy photo, drop it in /public/images and pass the alt text here.
 */
export function img(file: string, alt?: string): ImageRef {
  return {
    src: `/images/${file}`,
    alt: alt ?? library.get(file)?.description ?? "",
  };
}

export const mediaCredits = credits as MediaEntry[];
