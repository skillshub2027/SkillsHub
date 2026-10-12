/**
 * DRAFT legal text. It describes what this website actually does with
 * enquiry data, so it is a truthful starting point, but it has not been
 * reviewed by a lawyer and names no legal entity, address or jurisdiction.
 * Have it reviewed and completed before launch.
 */
export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

export const legalStatus = "Draft for legal review. Not yet the academy's final policy.";

export const privacy: LegalSection[] = [
  {
    heading: "What this policy covers",
    paragraphs: [
      "This policy explains what personal information Skills Hub Academy collects through this website, why, and what choices you have.",
    ],
  },
  {
    heading: "Information you give us",
    paragraphs: [
      "When you send an enquiry, application or corporate training request, we collect what you enter in the form: your name, email address, phone number if you provide one, the program or session you are interested in, your organisation and role for corporate enquiries, and your message.",
      "We ask only for what we need to reply to you. Please do not include sensitive personal information in your message.",
    ],
  },
  {
    heading: "How we use it",
    paragraphs: [
      "We use your details to respond to your enquiry, give you information about programs, dates and fees, and, if you choose to go ahead, to arrange your registration.",
      "We do not sell your information, and we do not add you to marketing lists unless you ask us to.",
    ],
  },
  {
    heading: "Where it goes",
    paragraphs: [
      "Enquiries are delivered to the academy's admissions team by email or to the academy's enquiry management system, using service providers who process the information on our behalf.",
      "If you choose to contact us on WhatsApp, your messages are handled by WhatsApp under its own terms and privacy policy.",
    ],
  },
  {
    heading: "How long we keep it",
    paragraphs: [
      "We keep enquiry records for as long as needed to deal with your request and for a reasonable period afterwards, unless you ask us to delete them sooner or the law requires us to keep them longer.",
    ],
  },
  {
    heading: "Cookies and analytics",
    paragraphs: [
      "This website does not currently set advertising or analytics cookies. If that changes, this policy will be updated and consent will be requested where required.",
    ],
  },
  {
    heading: "Your choices",
    paragraphs: [
      "You can ask us what information we hold about you, ask us to correct it, or ask us to delete it. Use the contact page to make a request and we will respond.",
    ],
  },
  {
    heading: "Changes to this policy",
    paragraphs: ["We may update this policy from time to time. The current version is always available on this page."],
  },
];

export const terms: LegalSection[] = [
  {
    heading: "About these terms",
    paragraphs: [
      "These terms apply to your use of the Skills Hub Academy website. By using the site you agree to them.",
    ],
  },
  {
    heading: "Information on this site",
    paragraphs: [
      "We work to keep program details, dates and fees accurate, but they can change. The details confirmed to you in writing by the admissions team at the time of registration are the ones that apply.",
    ],
  },
  {
    heading: "Enquiries and registration",
    paragraphs: [
      "Sending an enquiry or application through this website does not create a contract or guarantee a place. A place is confirmed only when the admissions team tells you so and any registration steps have been completed.",
      "Fees, payment terms, and cancellation and refund arrangements are provided at registration and form part of your agreement with the academy.",
    ],
  },
  {
    heading: "Certificates",
    paragraphs: [
      "Certificates of completion are awarded to learners who meet the stated requirements of a program. They are issued by Skills Hub Academy and do not represent a qualification from any other body unless that is expressly stated.",
    ],
  },
  {
    heading: "Using the site",
    paragraphs: [
      "Please do not misuse the website, attempt to disrupt it, or submit information that is false or that you have no right to share.",
    ],
  },
  {
    heading: "Content and ownership",
    paragraphs: [
      "The Skills Hub name, logo and the content of this website belong to Skills Hub Academy or its licensors. You may not reproduce them without permission, other than for your own personal reference.",
    ],
  },
  {
    heading: "Changes",
    paragraphs: ["We may update these terms. The current version is always available on this page."],
  },
];
