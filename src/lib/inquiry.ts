/**
 * Shape and validation of an enquiry. Shared by the form (for instant
 * feedback) and the API route (which never trusts the browser).
 */
import { t } from "@/i18n";

export type InquiryKind = "admissions" | "booking" | "corporate";

export interface InquiryInput {
  kind: InquiryKind;
  fullName: string;
  email: string;
  phone: string;
  /** Program title, or empty when undecided. */
  program: string;
  /** Who the place is for, when it is not the person writing (e.g. a child). */
  learner: string;
  session: string;
  message: string;
  company: string;
  role: string;
  teamSize: string;
  consent: boolean;
  /** Page the enquiry was sent from. */
  source: string;
}

export type InquiryField = keyof InquiryInput;
export type InquiryErrors = Partial<Record<InquiryField, string>>;

export const MESSAGE_MAX = 2000;
const FIELD_MAX = 200;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^\+?[\d\s().-]{6,20}$/;

export const emptyInquiry: InquiryInput = {
  kind: "admissions",
  fullName: "",
  email: "",
  phone: "",
  program: "",
  learner: "",
  session: "",
  message: "",
  company: "",
  role: "",
  teamSize: "",
  consent: false,
  source: "",
};

const text = (value: unknown, max = FIELD_MAX) => (typeof value === "string" ? value.trim().slice(0, max) : "");

/** Coerce unknown JSON into an enquiry, dropping anything unexpected. */
export function parseInquiry(raw: unknown): InquiryInput {
  const data = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const kinds: InquiryKind[] = ["admissions", "booking", "corporate"];
  return {
    kind: kinds.includes(data.kind as InquiryKind) ? (data.kind as InquiryKind) : "admissions",
    fullName: text(data.fullName),
    email: text(data.email).toLowerCase(),
    phone: text(data.phone, 30),
    program: text(data.program),
    learner: text(data.learner),
    session: text(data.session),
    // Kept over-length on purpose so validation can report it.
    message: typeof data.message === "string" ? data.message.trim().slice(0, MESSAGE_MAX + 1) : "",
    company: text(data.company),
    role: text(data.role),
    teamSize: text(data.teamSize, 40),
    consent: data.consent === true,
    source: text(data.source, 300),
  };
}

export function validateInquiry(input: InquiryInput): InquiryErrors {
  const errors: InquiryErrors = {};
  const messages = t.form.errors;

  if (input.fullName.trim().length < 2) errors.fullName = messages.nameRequired;
  if (!input.email.trim()) errors.email = messages.emailRequired;
  else if (!EMAIL_PATTERN.test(input.email.trim())) errors.email = messages.emailInvalid;
  if (input.phone.trim() && !PHONE_PATTERN.test(input.phone.trim())) errors.phone = messages.phoneInvalid;
  if (input.message.length > MESSAGE_MAX) errors.message = messages.messageTooLong;
  if (input.kind === "corporate") {
    if (!input.company.trim()) errors.company = messages.companyRequired;
    if (input.message.trim().length < 10) errors.message = messages.goalsRequired;
  }
  if (input.kind === "booking" && !input.program.trim()) errors.program = t.form.programRequired;
  if (!input.consent) errors.consent = messages.consentRequired;

  return errors;
}
