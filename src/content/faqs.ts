import type { Faq } from "./types";

/**
 * DRAFT answers. They are written to be safe and general, and each one must be
 * checked against the academy's actual policies before launch.
 */
export const faqs: Faq[] = [
  {
    id: "f-register",
    topic: "admissions",
    question: "How do I register?",
    answer:
      "Go to the Booking page, pick a program and a start date, and send your booking request. An admissions advisor will reply to confirm your place and the fees.",
    demo: true,
  },
  {
    id: "f-format",
    topic: "learning",
    question: "Are classes online or on campus?",
    answer:
      "All classes are taught in person at the academy. There are no online classes: you learn in our classrooms, alongside your instructor and the rest of the group.",
    demo: true,
  },
  {
    id: "f-beginners",
    topic: "learning",
    question: "Are courses suitable for beginners?",
    answer:
      "Many are. Every program shows its level and any prerequisites, and an advisor can help you choose a starting point if you are unsure.",
    demo: true,
  },
  {
    id: "f-certificate",
    topic: "certificates",
    question: "Will I receive a certificate?",
    answer:
      "Programs that award a Skills Hub Certificate of Completion say so on their page, along with what you need to do to earn it. The certificate confirms that you completed the program with Skills Hub Academy.",
    demo: true,
  },
  {
    id: "f-fees",
    topic: "admissions",
    question: "How can I learn about schedules and fees?",
    answer:
      "Upcoming start dates are listed on the Booking page as they are confirmed. For current fees and payment options, send a booking request or an enquiry and an advisor will send you the details.",
    demo: true,
  },
  {
    id: "f-corporate",
    topic: "corporate",
    question: "Can companies request customized training?",
    answer:
      "Yes. Tell us about your team and what you would like them to be able to do, and we will propose a program and schedule to suit, taught at the academy. Start with the corporate training enquiry form.",
    demo: true,
  },
  {
    id: "f-miss-session",
    topic: "learning",
    question: "What happens if I miss a session?",
    answer:
      "Session notes and practice material are shared with the group, and your instructor can point you to what to catch up on. Attendance requirements for the certificate are listed on each program page.",
    demo: true,
  },
  {
    id: "f-advisor",
    topic: "admissions",
    question: "Can I talk to someone before I decide?",
    answer:
      "Of course. Send an enquiry with your questions and an admissions advisor will get back to you. There is no obligation to register.",
    demo: true,
  },
];
