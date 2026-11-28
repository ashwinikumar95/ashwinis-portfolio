"use client";

import { CaretDown } from "@phosphor-icons/react";
import { useState } from "react";
import { faqItems } from "@/lib/site";

export function FaqList() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-surface">
      {faqItems.map((item, index) => {
        const open = openIndex === index;
        return (
          <div key={item.q}>
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition duration-300 ease-out-soft hover:bg-surface-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white sm:px-6"
              aria-expanded={open}
              onClick={() => setOpenIndex(open ? null : index)}
            >
              <span className="title-2 text-white">{item.q}</span>
              <CaretDown
                size={20}
                className={`shrink-0 text-muted transition duration-300 ease-out-soft ${
                  open ? "rotate-180 text-accent" : ""
                }`}
              />
            </button>
            <div
              className={`grid transition duration-500 ease-out-soft ${
                open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="body-6 px-5 pb-5 text-muted sm:px-6">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
