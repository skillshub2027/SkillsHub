import { Clock, Mail, MapPin, MessageCircle, Phone, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { site } from "@/content/site";
import { getContact } from "@/lib/content";
import { cn } from "@/lib/cn";
import { whatsappUrl } from "@/lib/whatsapp";
import { t } from "@/i18n";

interface Channel {
  key: string;
  icon: LucideIcon;
  label: string;
  /** What to show when the detail is set; null when it is not. */
  value: ReactNode | null;
  href?: string;
  external?: boolean;
  /** Spans both columns (addresses and hours need the room). */
  wide?: boolean;
}

/**
 * The ways to reach the academy, as tiles for a dark surface.
 *
 * A tile shows a real value only when that detail is filled in in the admin
 * (or, for WhatsApp, in the environment). In demo mode the unset ones appear
 * as clearly marked placeholders so the layout can be judged; on the live site
 * they are simply left out.
 */
export async function ContactChannels({ whatsappMessage = t.whatsapp.general }: { whatsappMessage?: string }) {
  const { email, phone, address, openingHours } = await getContact();
  const whatsapp = whatsappUrl(whatsappMessage);
  const showPlaceholders = site.contentMode === "demo";

  const channels: Channel[] = [
    { key: "email", icon: Mail, label: "Email", value: email, href: email ? `mailto:${email}` : undefined },
    { key: "phone", icon: Phone, label: "Phone", value: phone, href: phone ? `tel:${phone.replace(/[^\d+]/g, "")}` : undefined },
    {
      key: "whatsapp",
      icon: MessageCircle,
      label: "WhatsApp",
      value: whatsapp ? t.actions.whatsapp : null,
      href: whatsapp ?? undefined,
      external: true,
    },
    {
      key: "hours",
      icon: Clock,
      label: "Opening hours",
      value: openingHours
        ? openingHours.map((entry) => (
            <span key={entry.days} className="block">
              {entry.days}: {entry.hours}
            </span>
          ))
        : null,
    },
    {
      key: "address",
      icon: MapPin,
      label: "Visit us",
      wide: true,
      value: address ? (
        <address className="not-italic">
          {address.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </address>
      ) : null,
    },
  ];

  const visible = channels.filter((channel) => channel.value !== null || showPlaceholders);
  if (visible.length === 0) return null;

  return (
    <ul className="grid grid-cols-2 gap-3">
      {visible.map((channel) => {
        const Icon = channel.icon;
        const set = channel.value !== null;
        const body = (
          <>
            <span
              className={cn(
                "flex size-12 flex-none items-center justify-center rounded-2xl transition-colors duration-300",
                set ? "bg-azure text-white group-hover:bg-white group-hover:text-azure-deep" : "bg-white/8 text-white/45",
              )}
            >
              <Icon aria-hidden className="size-5" />
            </span>
            <span className="min-w-0">
              <span className="block text-[0.8125rem] font-semibold text-white/60">{channel.label}</span>
              <span className={cn("mt-0.5 block break-words font-display text-[1.0625rem] font-semibold leading-snug", !set && "text-white/45")}>
                {set ? channel.value : "To be published"}
              </span>
            </span>
          </>
        );
        const tile = cn(
          "group flex h-full items-center gap-4 rounded-3xl border p-4 transition-[background-color,border-color] duration-300 max-sm:flex-col max-sm:items-start max-sm:gap-3 max-sm:p-3.5",
          set ? "border-white/14 bg-white/7 backdrop-blur-md" : "border-dashed border-white/18",
          set && channel.href && "hover:border-azure-bright/60 hover:bg-white/12",
        );
        return (
          <li key={channel.key} className={cn(channel.wide && "col-span-2")}>
            {set && channel.href ? (
              <a href={channel.href} className={tile} {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                {body}
              </a>
            ) : (
              <div className={tile}>{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
