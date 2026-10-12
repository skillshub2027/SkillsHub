import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "dark" | "outline" | "light" | "outline-light";
type Size = "md" | "lg";

const base =
  "group/btn relative inline-flex items-center justify-center gap-3 rounded-full font-semibold tracking-[-0.005em] transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-out-quint active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60 text-center whitespace-nowrap";

const variants: Record<Variant, string> = {
  primary: "bg-azure-deep text-white shadow-[0_10px_30px_-10px_rgba(14,119,234,0.75)] hover:bg-azure hover:shadow-[0_16px_40px_-10px_rgba(14,119,234,0.9)]",
  dark: "bg-ink text-white hover:bg-azure-deep",
  outline: "border-[1.5px] border-ink/20 bg-white text-ink hover:border-ink hover:bg-ink hover:text-white",
  light: "bg-white text-ink shadow-[0_10px_30px_-12px_rgba(0,0,0,0.5)] hover:bg-sky",
  "outline-light": "border-[1.5px] border-white/35 bg-white/5 text-white backdrop-blur-sm hover:border-white hover:bg-white hover:text-ink",
};

const sizes: Record<Size, string> = {
  md: "min-h-12 px-6 text-[0.9375rem]",
  lg: "min-h-14 px-7 text-base",
};

// The arrow sits in its own disc and nudges forward on hover.
const discs: Record<Variant, string> = {
  primary: "bg-white/20",
  dark: "bg-white/15",
  outline: "bg-ink/8 group-hover/btn:bg-white/20",
  light: "bg-azure-deep text-white",
  "outline-light": "bg-white/15 group-hover/btn:bg-ink/10",
};

interface StyleProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  /** Show the trailing arrow disc. */
  arrow?: boolean;
  children: ReactNode;
}

export function buttonClass({ variant = "primary", size = "md", className, arrow }: Omit<StyleProps, "children"> = {}) {
  return cn(base, variants[variant], sizes[size], arrow && (size === "lg" ? "pe-2.5" : "pe-2"), className);
}

function Arrow({ variant = "primary", size = "md" }: { variant?: Variant; size?: Size }) {
  return (
    <span
      aria-hidden
      className={cn(
        "flex flex-none items-center justify-center rounded-full transition-[background-color,transform] duration-300 ease-out-quint group-hover/btn:translate-x-0.5 rtl:rotate-180",
        size === "lg" ? "size-9" : "size-8",
        discs[variant],
      )}
    >
      <ArrowRight className="size-4" />
    </span>
  );
}

/** A link that looks like a button. External URLs open in a new tab. */
export function ButtonLink({
  href,
  variant,
  size,
  className,
  arrow,
  children,
  ...rest
}: StyleProps & { href: string } & Omit<ComponentProps<"a">, "href" | "className" | "children">) {
  const classes = buttonClass({ variant, size, className, arrow });
  const content = (
    <>
      {children}
      {arrow ? <Arrow variant={variant} size={size} /> : null}
    </>
  );
  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...rest}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {content}
    </Link>
  );
}

export function Button({
  variant,
  size,
  className,
  arrow,
  children,
  type = "button",
  ...rest
}: StyleProps & Omit<ComponentProps<"button">, "className" | "children">) {
  return (
    <button type={type} className={buttonClass({ variant, size, className, arrow })} {...rest}>
      {children}
      {arrow ? <Arrow variant={variant} size={size} /> : null}
    </button>
  );
}
