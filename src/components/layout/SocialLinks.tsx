import type { SiteConfig } from "@/content/types";
import { cn } from "@/lib/cn";

type Social = SiteConfig["social"];
type Network = keyof Social;

// Simple brand glyphs, drawn inline because the icon set does not ship logos.
const networks: Record<Network, { label: string; path: string }> = {
  linkedin: {
    label: "LinkedIn",
    path: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.6h.06c.53-.95 1.83-1.95 3.76-1.95 4.02 0 4.76 2.5 4.76 5.76v5.59h-4v-4.96c0-1.18-.02-2.7-1.74-2.7-1.74 0-2 1.28-2 2.61v5.05h-4v-11Z",
  },
  instagram: {
    label: "Instagram",
    path: "M12 2.75c3.01 0 3.37.01 4.56.07 3.06.14 4.49 1.59 4.63 4.63.05 1.19.06 1.54.06 4.55s-.01 3.37-.06 4.55c-.14 3.04-1.57 4.49-4.63 4.63-1.19.05-1.54.07-4.56.07s-3.37-.01-4.55-.07c-3.07-.14-4.5-1.6-4.63-4.63-.06-1.18-.07-1.54-.07-4.55s.01-3.36.07-4.55C2.96 4.4 4.39 2.96 7.45 2.82c1.18-.06 1.54-.07 4.55-.07Zm0 4.5a4.75 4.75 0 1 0 0 9.5 4.75 4.75 0 0 0 0-9.5Zm0 1.75a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm5-3.1a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2Z",
  },
  facebook: {
    label: "Facebook",
    path: "M13.5 21v-7.5H16l.5-3.25h-3V8.4c0-.9.3-1.65 1.7-1.65h1.45V3.9c-.3-.04-1.2-.15-2.3-.15-2.4 0-4.05 1.45-4.05 4.15v2.35H7.75v3.25h2.55V21h3.2Z",
  },
  youtube: {
    label: "YouTube",
    path: "M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.28 5 12 5 12 5s-6.28 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2C2 8.77 2 12 2 12s0 3.23.4 4.8a2.5 2.5 0 0 0 1.76 1.77C5.72 19 12 19 12 19s6.28 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77c.4-1.57.4-4.8.4-4.8s0-3.23-.4-4.8ZM10 15V9l5.2 3-5.2 3Z",
  },
  x: {
    label: "X",
    path: "M17.2 3.5h3.1l-6.8 7.75 8 10.25h-6.25l-4.9-6.2-5.6 6.2H1.65l7.25-8.3L1.25 3.5h6.4l4.4 5.7 5.15-5.7Zm-1.1 16.15h1.7L6.7 5.25H4.85l11.25 14.4Z",
  },
  tiktok: {
    label: "TikTok",
    path: "M16.5 3c.3 2.2 1.6 3.6 3.75 3.75v3.1c-1.3.1-2.5-.3-3.7-1v5.9c0 6.1-6.7 8-9.6 3.9-1.85-2.6-.7-7.3 4.55-7.5v3.25c-.4.07-.8.17-1.2.3-1.1.4-1.75 1.1-1.55 2.35.35 2.4 4.6 3.1 4.25-1.6V3h3.5Z",
  },
};

/** Renders only the networks that have a URL; renders nothing if there are none. */
export function SocialLinks({ social, label, className }: { social: Social; label: string; className?: string }) {
  const entries = (Object.keys(networks) as Network[]).filter((network) => social[network]);
  if (entries.length === 0) return null;

  return (
    <ul aria-label={label} className={cn("flex flex-wrap gap-2", className)}>
      {entries.map((network) => (
        <li key={network}>
          <a
            href={social[network]}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={networks[network].label}
            className="flex size-11 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:border-white hover:bg-white hover:text-charcoal"
          >
            <svg viewBox="0 0 24 24" aria-hidden className="size-[1.125rem] fill-current">
              <path d={networks[network].path} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
