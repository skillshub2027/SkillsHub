"use client";

import { CircleAlert, CircleCheck } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { Button, buttonClass } from "@/components/ui/Button";
import {
  emptyInquiry,
  MESSAGE_MAX,
  validateInquiry,
  type InquiryErrors,
  type InquiryField,
  type InquiryInput,
  type InquiryKind,
} from "@/lib/inquiry";
import { cn } from "@/lib/cn";
import { t } from "@/i18n";
import { SelectField, TextAreaField, TextField } from "./Field";

export interface FormProgram {
  slug: string;
  title: string;
  sessions: { id: string; label: string }[];
}

interface InquiryFormProps {
  /** "booking" asks for a program and offers its start dates; the others are plain enquiries. */
  kind?: InquiryKind;
  programs: FormProgram[];
  /** Preselect a program (by slug) and optionally one of its sessions. */
  defaultProgram?: string;
  defaultSession?: string;
  /** Fallback ways to reach admissions, shown only if sending fails. */
  contactEmail?: string | null;
  whatsappHref?: string | null;
  /** Prefix that keeps field ids unique when two forms share a page. */
  idPrefix?: string;
  submitLabel?: string;
}

type Status = "idle" | "sending" | "sent" | "error";

const fieldOrder: InquiryField[] = ["fullName", "email", "phone", "company", "program", "message", "consent"];

export function InquiryForm({
  kind = "admissions",
  programs,
  defaultProgram = "",
  defaultSession = "",
  contactEmail,
  whatsappHref,
  idPrefix = "enquiry",
  submitLabel,
}: InquiryFormProps) {
  const [values, setValues] = useState<InquiryInput>({ ...emptyInquiry, kind });
  const [programSlug, setProgramSlug] = useState(defaultProgram);
  const [sessionId, setSessionId] = useState(defaultSession);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [failure, setFailure] = useState<string | null>(null);
  const startedAt = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const program = useMemo(() => programs.find((entry) => entry.slug === programSlug), [programs, programSlug]);
  const isCorporate = kind === "corporate";
  const isBooking = kind === "booking";
  const id = (name: string) => `${idPrefix}-${name}`;
  const sendLabel = submitLabel ?? (isBooking ? t.form.requestBooking : t.actions.sendEnquiry);

  const set = <K extends InquiryField>(field: K, value: InquiryInput[K]) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  };

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const payload: InquiryInput = {
      ...values,
      program: program?.title ?? "",
      session: program?.sessions.find((session) => session.id === sessionId)?.label ?? "",
      source: window.location.pathname,
    };

    const found = validateInquiry(payload);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus("idle");
      setFailure(null);
      const first = fieldOrder.find((field) => found[field]);
      if (first) formRef.current?.querySelector<HTMLElement>(`#${id(first)}`)?.focus();
      return;
    }

    setStatus("sending");
    setFailure(null);

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payload,
          website: honeypotRef.current?.value ?? "",
          elapsedMs: Date.now() - startedAt.current,
        }),
      });
      const result = (await response.json().catch(() => null)) as
        | { ok: boolean; code?: string; errors?: InquiryErrors }
        | null;

      if (response.ok && result?.ok) {
        setStatus("sent");
        requestAnimationFrame(() => resultRef.current?.focus());
        return;
      }

      if (result?.code === "invalid" && result.errors) {
        setErrors(result.errors);
        setStatus("idle");
        return;
      }

      const messages = t.form.errors;
      setFailure(
        result?.code === "not_configured"
          ? messages.notConfigured
          : result?.code === "rate_limited"
            ? messages.rateLimited
            : messages.deliveryFailed,
      );
      setStatus("error");
    } catch {
      setFailure(t.form.errors.network);
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div ref={resultRef} tabIndex={-1} role="status" className="rounded-3xl border border-ok/40 bg-white p-7 outline-none md:p-9">
        <CircleCheck aria-hidden className="size-9 text-ok" />
        <h3 className="t-h3 mt-4">{isBooking ? t.form.successBookingTitle : t.form.successTitle}</h3>
        <p className="mt-3 max-w-[52ch] text-charcoal">
          {isBooking ? t.form.successBooking : isCorporate ? t.form.successCorporate : t.form.successBody}
        </p>
        <Button
          variant="outline"
          className="mt-6"
          onClick={() => {
            setValues({ ...emptyInquiry, kind });
            startedAt.current = Date.now();
            setStatus("idle");
          }}
        >
          {t.actions.sendAnother}
        </Button>
      </div>
    );
  }

  const hasErrors = Object.values(errors).some(Boolean);

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      {/* Bookings lead with what is being booked. */}
      {isBooking ? (
        <>
          <SelectField
            id={id("program")}
            label={t.form.program}
            name="program"
            value={programSlug}
            error={errors.program}
            required
            onChange={(event) => {
              setProgramSlug(event.target.value);
              setSessionId("");
              if (errors.program) setErrors((current) => ({ ...current, program: undefined }));
            }}
            wrapperClassName={program && program.sessions.length > 0 ? undefined : "sm:col-span-2"}
          >
            <option value="">Choose a program…</option>
            {programs.map((entry) => (
              <option key={entry.slug} value={entry.slug}>
                {entry.title}
              </option>
            ))}
          </SelectField>
          {program && program.sessions.length > 0 ? (
            <SelectField id={id("session")} label={t.form.session} name="session" value={sessionId} onChange={(event) => setSessionId(event.target.value)}>
              <option value="">{t.form.sessionNoPreference}</option>
              {program.sessions.map((session) => (
                <option key={session.id} value={session.id}>
                  {session.label}
                </option>
              ))}
            </SelectField>
          ) : null}
        </>
      ) : null}

      <TextField
        id={id("fullName")}
        label={t.form.fullName}
        name="fullName"
        autoComplete="name"
        value={values.fullName}
        onChange={(event) => set("fullName", event.target.value)}
        error={errors.fullName}
        required
        wrapperClassName={isCorporate || isBooking ? undefined : "sm:col-span-2"}
      />
      {isCorporate ? (
        <TextField id={id("role")} label={t.form.role} name="role" autoComplete="organization-title" value={values.role} onChange={(event) => set("role", event.target.value)} optional />
      ) : null}
      {isBooking ? (
        <TextField id={id("learner")} label={t.form.learnerName} name="learner" value={values.learner} onChange={(event) => set("learner", event.target.value)} hint={t.form.learnerHint} optional />
      ) : null}
      <TextField
        id={id("email")}
        label={t.form.email}
        name="email"
        type="email"
        inputMode="email"
        autoComplete="email"
        value={values.email}
        onChange={(event) => set("email", event.target.value)}
        error={errors.email}
        required
      />
      <TextField
        id={id("phone")}
        label={t.form.phone}
        name="phone"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        value={values.phone}
        onChange={(event) => set("phone", event.target.value)}
        error={errors.phone}
        hint={t.form.phoneHint}
        optional
      />

      {isCorporate ? (
        <>
          <TextField
            id={id("company")}
            label={t.form.company}
            name="company"
            autoComplete="organization"
            value={values.company}
            onChange={(event) => set("company", event.target.value)}
            error={errors.company}
            required
          />
          <SelectField id={id("teamSize")} label={t.form.teamSize} name="teamSize" value={values.teamSize} onChange={(event) => set("teamSize", event.target.value)} optional>
            <option value="">—</option>
            {t.form.teamSizeOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </SelectField>
        </>
      ) : null}

      {/* Plain enquiries can mention a program, but do not have to. */}
      {!isBooking && programs.length > 0 ? (
        <SelectField
          id={id("program")}
          label={t.form.program}
          name="program"
          value={programSlug}
          onChange={(event) => {
            setProgramSlug(event.target.value);
            setSessionId("");
          }}
          wrapperClassName="sm:col-span-2"
          optional
        >
          <option value="">{t.form.programUndecided}</option>
          {programs.map((entry) => (
            <option key={entry.slug} value={entry.slug}>
              {entry.title}
            </option>
          ))}
        </SelectField>
      ) : null}

      <TextAreaField
        id={id("message")}
        label={isCorporate ? t.form.goals : t.form.message}
        name="message"
        value={values.message}
        maxLength={MESSAGE_MAX + 200}
        onChange={(event) => set("message", event.target.value)}
        error={errors.message}
        hint={isCorporate ? undefined : t.form.messageHint}
        optional={!isCorporate}
        required={isCorporate}
        wrapperClassName="sm:col-span-2"
      />

      {/* Spam trap: hidden from people and assistive technology; only scripts fill it in. */}
      <div aria-hidden className="sr-only">
        <label>
          Website
          <input ref={honeypotRef} type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>

      <div className="sm:col-span-2">
        <label className="flex cursor-pointer items-start gap-3">
          <input
            id={id("consent")}
            type="checkbox"
            name="consent"
            checked={values.consent}
            onChange={(event) => set("consent", event.target.checked)}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? `${id("consent")}-error` : undefined}
            className="mt-0.5 size-6 flex-none accent-azure-deep"
          />
          <span>{t.form.consent}</span>
        </label>
        {errors.consent ? (
          <p id={`${id("consent")}-error`} className="t-small mt-1.5 font-semibold text-alert">
            {errors.consent}
          </p>
        ) : null}
        <p className="t-small mt-3 text-mute">
          {t.form.privacyNote}{" "}
          <Link href="/privacy" className="link">
            {t.form.privacyLink}
          </Link>
        </p>
      </div>

      <div className="sm:col-span-2" aria-live="polite">
        {hasErrors ? (
          <p role="alert" className="mb-4 flex items-start gap-2.5 font-semibold text-alert">
            <CircleAlert aria-hidden className="mt-0.5 size-5 flex-none" />
            {t.form.errors.summary}
          </p>
        ) : null}
        {status === "error" && failure ? (
          <div role="alert" className="mb-5 rounded-3xl border border-alert/40 bg-white p-5">
            <p className="flex items-start gap-2.5 font-semibold text-alert">
              <CircleAlert aria-hidden className="mt-0.5 size-5 flex-none" />
              {failure}
            </p>
            {contactEmail || whatsappHref ? (
              <div className="mt-3 ps-[1.875rem]">
                <p className="t-small text-charcoal">{t.form.errors.alternative}</p>
                <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
                  {whatsappHref ? (
                    <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="link font-semibold">
                      {t.actions.whatsapp}
                    </a>
                  ) : null}
                  {contactEmail ? (
                    <a href={`mailto:${contactEmail}`} className="link font-semibold">
                      {contactEmail}
                    </a>
                  ) : null}
                </div>
              </div>
            ) : null}
          </div>
        ) : null}
        <button type="submit" disabled={status === "sending"} className={cn(buttonClass({ size: "lg" }), "w-full sm:w-auto")}>
          {status === "sending" ? t.actions.sending : sendLabel}
        </button>
      </div>
    </form>
  );
}
