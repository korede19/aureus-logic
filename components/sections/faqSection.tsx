'use client';

import { useState } from 'react';

interface FAQ {
  question: string;
  answer: string;
}

const faqs: FAQ[] = [
  {
    question: 'Does Aureus Logic place trades for me?',
    answer:
      'No. It is an educational intelligence tool. We believe in "Human + AI", not "AI replacement". Aureus validates the setup; you push the button. This ensures you maintain control of your capital.',
  },
  {
    question: 'What markets does it zero in on?',
    answer:
      'We are launching With Gold and Oil, with currencies, cryptocurrencies and indices to follow shortly.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 bg-velvet-dark border-t border-emerald-900">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-white mb-8 text-center serif">
          Technical Specifications & FAQ
        </h2>
        <div className="grid gap-4">
          {faqs.map((faq, index) => (
            <details
              key={index}
              className="bg-emerald-900/30 border border-emerald-800 rounded p-4 group"
              open={openIndex === index}
            >
              <summary
                className="font-bold text-white cursor-pointer flex justify-between items-center"
                onClick={(e) => {
                  e.preventDefault();
                  toggleFaq(index);
                }}
              >
                {faq.question}
                <span
                  className={`text-yellow-500 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                >
                  ▼
                </span>
              </summary>
              {openIndex === index && (
                <div className="mt-4 text-emerald-200 text-sm">{faq.answer}</div>
              )}
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}