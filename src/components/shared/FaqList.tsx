import { AccordionItem } from "@/components/ui/Accordion";

interface FaqListProps {
  items: { question: string; answer: string }[];
  /** Give each list on a page its own group so they open independently. */
  group: string;
  tone?: "light" | "dark";
}

export function FaqList({ items, group, tone }: FaqListProps) {
  return (
    <div className="grid gap-3">
      {items.map((item) => (
        <AccordionItem key={item.question} title={item.question} group={group} tone={tone}>
          <p>{item.answer}</p>
        </AccordionItem>
      ))}
    </div>
  );
}

/** FAQPage structured data for the same items. */
export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
