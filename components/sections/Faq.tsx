"use client";

import { useState } from "react";
import { Pill } from "@/components/ui/Pill";
import { cn } from "@/lib/utils";
import type { FaqItem } from "@/types";

export function Faq({ faqs }: { faqs: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq">
      <div className="wrap c">
        <Pill>FAQ</Pill>
        <h2>
          Everything you need to know before you hire with <span className="cyan">HRTray</span>
        </h2>
        <div className="faq" id="fq">
          {faqs.map((item, k) => (
            <div key={item.question} className={cn("fq", open === k && "o")}>
              <button
                type="button"
                aria-expanded={open === k}
                aria-controls={`faq-a-${k}`}
                onClick={() => setOpen(open === k ? null : k)}
              >
                {item.question}
                <svg width="12" height="8" viewBox="0 0 12 8" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M1 1l5 5 5-5" />
                </svg>
              </button>
              <div className="a" id={`faq-a-${k}`} role="region">
                <div>{item.answer}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
