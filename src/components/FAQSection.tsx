"use client";
import { useId, useState } from "react";
import Link from "next/link";

const FAQS = [
  {
    q: "How do you prevent fake profiles?",
    a: "We manually verify each profile through ID checks to ensure authenticity and safety.",
  },
  {
    q: "Is my personal information secure?",
    a: "Yes. We use industry-standard encryption and give you full control over who can see your details.",
  },
  {
    q: "Can I search for matches in my city?",
    a: "Absolutely. Use location filters to discover people close to you.",
  },
  {
    q: "Do you allow profiles from outside the Brahmin community?",
    a: "Our focus is community-first, but you can widen your preferences whenever you like.",
  },
  {
    q: "How much does it cost to join?",
    a: "You can start for free. Premium plans are optional and add extra features.",
  },
  {
    q: "Can I hide my profile from public search?",
    a: "Yes. Turn on ‘Private Profile’ in settings to be visible only to matches you allow.",
  },
];

function Caret({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 10 6"
      aria-hidden="true"
      className={`h-[7px] w-[11px] shrink-0 fill-ink transition-transform duration-200 ${open ? "rotate-180" : ""}`}
    >
      <path d="M0 0h10L5 6z" />
    </svg>
  );
}

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="faqs" className="scroll-mt-20 bg-paper py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <h2 className="text-xl font-medium text-ink sm:text-[22px]">Frequently Asked Questions</h2>

        <div className="mt-8 space-y-3 sm:mt-10">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            const panelId = `${baseId}-panel-${i}`;
            return (
              <div key={item.q} className="rounded-sm bg-sand">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left sm:px-5"
                  >
                    <span className="text-[13px] font-medium text-ink">{item.q}</span>
                    <Caret open={isOpen} />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-4 pb-4 text-[13px] text-ink/85 sm:px-5">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-14 text-center">
          <p className="text-[13px] font-medium text-ink">Still Have Questions?</p>
          <p className="mt-2 text-[13px] text-ink/85">We’re here to help you every step of the way.</p>
          <Link
            href="#contact"
            className="mt-5 inline-block rounded-full bg-maroon px-9 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-maroon-dark"
          >
            Ask Now
          </Link>
        </div>
      </div>
    </section>
  );
}
