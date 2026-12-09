import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { CLINIC } from '@/config/clinic';

const FAQS = [
  {
    question: 'Where is the clinic located?',
    answer: CLINIC.addressFull,
  },
  {
    question: 'What are the clinic timings?',
    answer: `The clinic is open ${CLINIC.timings.weekdays}: ${CLINIC.timings.morning} and ${CLINIC.timings.evening}. Sunday: ${CLINIC.timings.sunday}.`,
  },
  {
    question: 'How can I book an appointment?',
    answer: `You can request an appointment using the booking form on this website, or simply call the clinic at ${CLINIC.phoneDisplay} during consultation hours. Your appointment is subject to confirmation by the clinic.`,
  },
  {
    question: "What is Dr. Devinder Singh's qualification?",
    answer: `${CLINIC.doctor} holds a BHMS (Pb) degree and has 21 years of professional experience in homeopathic practice.`,
  },
  {
    question: 'How can I get directions?',
    answer:
      'Use the "Get Directions" button in the Google Profile section above — it opens Google Maps with the clinic location ready for turn-by-turn navigation.',
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-header bg-warm-white py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-plum-400">
            FAQ
          </p>
          <h2 className="mt-3 font-display text-3xl leading-tight text-plum-700 sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mt-10 space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-3xl border border-plum-100 bg-white shadow-soft"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-sm font-semibold text-plum-700 sm:text-base">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-plum-400 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-sm leading-relaxed text-charcoal/70">{faq.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
