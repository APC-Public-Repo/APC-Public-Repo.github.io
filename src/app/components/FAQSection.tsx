import { ChevronDown } from 'lucide-react';
import * as Accordion from '@radix-ui/react-accordion';
import type { PageType } from '../types/navigation';

const faqs = [
  {
    question: 'How can I join the APC Research group?',
    answer: 'We welcome researchers, graduate students, and collaborators in nanotechnology. Send us your CV and research interests through the contact page. We typically recruit during academic semesters and for specific project openings.',
  },
  {
    question: 'Can I do my thesis research at APC?',
    answer: 'Yes. We collaborate with universities and supervise both Master\'s and PhD thesis research. Contact us to discuss a topic that fits our research subteams.',
  },
];

export function FAQSection({ onNavigate }: { onNavigate: (page: PageType) => void }) {
  return (
    <section className="page-container py-16">
      <h2 className="mb-6">Frequently Asked Questions</h2>

      <Accordion.Root type="single" collapsible className="max-w-3xl divide-y border-y">
        {faqs.map((faq) => (
          <Accordion.Item key={faq.question} value={faq.question}>
            <Accordion.Header>
              <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 py-5 text-left hover:text-secondary">
                {faq.question}
                <ChevronDown
                  className="flex-shrink-0 text-secondary transition-transform duration-300 group-data-[state=open]:rotate-180"
                  size={20}
                />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up overflow-hidden">
              <p className="max-w-prose pb-5 leading-relaxed text-gray-700">{faq.answer}</p>
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>

      <button type="button" onClick={() => onNavigate('contact')} className="btn mt-8">
        Contact us
      </button>
    </section>
  );
}
