import Link from "next/link";
import { buttonClass } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import type { CourseSession, ProgramFee, RegistrationStatus } from "@/content/types";
import { cn } from "@/lib/cn";
import { dateParts, formatDate, formatFee } from "@/lib/format";
import { t } from "@/i18n";

export interface SessionRow extends CourseSession {
  program: { slug: string; title: string; durationLabel: string; instructors: string[]; fee: ProgramFee | null };
}

const actionLabel: Record<RegistrationStatus, string | null> = {
  open: t.actions.bookThisDate,
  waitlist: t.actions.joinWaitlist,
  full: null,
  closed: null,
};

interface SessionListProps {
  sessions: SessionRow[];
  /** The session currently chosen in the booking form, highlighted in the list. */
  selectedId?: string;
}

/** The booking timetable: one row per start date, led by a calendar tile. */
export function SessionList({ sessions, selectedId }: SessionListProps) {
  return (
    <ul className="grid gap-3">
      {sessions.map((session) => {
        const date = dateParts(session.startDate);
        const action = actionLabel[session.registration];
        const selected = session.id === selectedId;
        return (
          <li
            key={session.id}
            className={cn(
              "group grid gap-x-7 gap-y-4 rounded-3xl border bg-white p-4 transition-[border-color,box-shadow,translate] duration-500 ease-out-quint md:grid-cols-[auto_1fr_auto] md:items-center md:p-5 md:pe-6",
              selected
                ? "border-azure-deep shadow-[var(--shadow-lift)]"
                : "border-line hover:-translate-y-0.5 hover:border-azure/40 hover:shadow-[var(--shadow-lift)]",
            )}
          >
            {/* Calendar tile */}
            <p
              className={cn(
                "flex size-[4.75rem] flex-none flex-col items-center justify-center rounded-2xl leading-none transition-colors duration-500",
                selected ? "bg-azure-deep text-white" : "bg-sky text-azure-dark group-hover:bg-azure-deep group-hover:text-white",
              )}
            >
              <span className="font-display text-[1.875rem] font-semibold tracking-[-0.03em]">{date.day}</span>
              <span className="mt-1 text-[0.75rem] font-semibold tracking-[0.08em] uppercase">{date.month}</span>
            </p>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                <h3 className="t-h3">{session.program.title}</h3>
                {session.demo ? <Tag tone="demo">{t.program.sampleDate}</Tag> : null}
                {selected ? <Tag tone="azure">Selected</Tag> : null}
              </div>
              <dl className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[0.875rem] text-ink">
                <div className="flex gap-1.5">
                  <dt className="text-mute">{t.program.starts}</dt>
                  <dd className="font-semibold">
                    {date.weekday} {formatDate(session.startDate, "short")}
                  </dd>
                </div>
                <div className="flex gap-1.5">
                  <dt className="text-mute">{t.program.schedule}</dt>
                  <dd className="font-semibold">
                    {session.days}, {session.time}
                  </dd>
                </div>
                <div className="flex gap-1.5">
                  <dt className="text-mute">{t.program.duration}</dt>
                  <dd className="font-semibold">{session.program.durationLabel}</dd>
                </div>
                {session.location ? (
                  <div className="flex gap-1.5">
                    <dt className="text-mute">{t.program.room}</dt>
                    <dd className="font-semibold">{session.location}</dd>
                  </div>
                ) : null}
                {session.program.instructors.length > 0 ? (
                  <div className="flex gap-1.5">
                    <dt className="text-mute">{t.program.instructor}</dt>
                    <dd className="font-semibold">{session.program.instructors.join(", ")}</dd>
                  </div>
                ) : null}
                {session.capacity ? (
                  <div className="flex gap-1.5">
                    <dt className="text-mute">{t.program.capacity}</dt>
                    <dd className="font-semibold">{t.program.capacityValue(session.capacity)}</dd>
                  </div>
                ) : null}
                <div className="flex gap-1.5">
                  <dt className="text-mute">{t.program.fee}</dt>
                  <dd className="font-semibold">{session.program.fee ? formatFee(session.program.fee) : t.program.feeOnRequest}</dd>
                </div>
              </dl>
            </div>

            <div className="md:text-end">
              {action ? (
                <Link
                  // Reloads the page with this date chosen and jumps to the form.
                  href={`/booking?program=${session.program.slug}&session=${session.id}#book`}
                  className={buttonClass({ variant: session.registration === "open" ? "primary" : "outline", className: "w-full md:w-auto" })}
                >
                  {action}
                  <span className="sr-only">
                    : {session.program.title}, {formatDate(session.startDate)}
                  </span>
                </Link>
              ) : (
                <span className="t-fact text-mute">{t.registration[session.registration]}</span>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
