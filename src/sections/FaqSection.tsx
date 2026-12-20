import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqItems } from "../data/extraData";

export const FaqSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="border-t border-[#E7D8C6] bg-[#F6EFE6] py-20 dark:border-[#3A251D] dark:bg-[#1E120E]"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
        <div className="text-center">
          <p className="font-script text-2xl text-[#A66E36] dark:text-[#C58B4E]">
            Good to know
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#2A1A14] sm:text-4xl dark:text-[#F6EFE6]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mt-10 divide-y divide-[#C58B4E]/25 rounded-3xl border border-[#C58B4E]/30 bg-[#FBF7F1] px-6 dark:bg-[#2A1A14]">
          {faqItems.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className="py-4">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 py-1 text-left cursor-pointer"
                >
                  <span className="font-display text-base font-semibold text-[#2A1A14] sm:text-lg dark:text-[#F6EFE6]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#C58B4E] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-2.5 pr-8 text-sm leading-relaxed text-[#4A2F25]/85 dark:text-[#E7D8C6]/80">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
