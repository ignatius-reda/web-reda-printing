import { faq } from "@/data/faq";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";

export function FaqSection() {
  return (
    <section id="faq" className="print-width grid gap-8 py-12 lg:grid-cols-12 lg:py-16">
      <h2 className="lg:col-span-5">FAQ Teknis Cetak Offset</h2>
      <Accordion className="divide-y border-y lg:col-span-7">
        {faq.map(({ question, answer }) => (
          <AccordionItem key={question} value={question}>
            <AccordionTrigger>{question}</AccordionTrigger>
            <AccordionContent><p>{answer}</p></AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
