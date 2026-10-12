import Image from "next/image";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

interface LogoProps {
  /** "color" for light backgrounds, "white" for azure and charcoal ones. */
  tone?: "color" | "white";
  layout?: "horizontal" | "stacked";
  className?: string;
  priority?: boolean;
}

// Intrinsic sizes of the files in /public/brand, cut from the supplied artwork.
const files = {
  horizontal: { width: 1080, height: 300 },
  stacked: { width: 900, height: 839 },
};

/** The supplied Skills Hub logo, unaltered. Set the height with `className`; width follows. */
export function Logo({ tone = "color", layout = "horizontal", className, priority }: LogoProps) {
  const { width, height } = files[layout];
  return (
    <Image
      src={`/brand/logo-${layout}${tone === "white" ? "-white" : ""}.png`}
      alt={site.name}
      width={width}
      height={height}
      priority={priority}
      sizes={layout === "horizontal" ? "220px" : "320px"}
      className={cn("w-auto", className)}
    />
  );
}
