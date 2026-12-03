"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { faqItems } from "@/data/faq";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-canvas py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 md:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <SectionHeading eyebrow="FAQ" title="Good questions." />
          <div className="mt-10 rounded-2xl bg-navy p-7 text-white">
            <p className="font-display text-xl font-bold">Still have a question?</p>
            <p className="mt-2 text-sm text-white/70">Our team replies within one working day.</p>
            <Link
              href="/contact"
              className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-light"
            >
              Contact us <ArrowRight size={15} className="transition group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>

        <div className="border-t border-navy/15">
          {faqItems.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.question} className="border-b border-navy/15">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-center justify-between gap-6 py-6 text-left font-display text-xl font-semibold tracking-tight text-navy"
                  >
                    {item.question}
                    {/* Plus that turns into a minus */}
                    <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-navy/20 transition group-hover:border-brand">
                      <span className="absolute h-0.5 w-3 rounded bg-current" />
                      <span
                        className={`absolute h-3 w-0.5 rounded bg-current transition-transform duration-300 ${isOpen ? "scale-y-0" : ""}`}
                      />
                    </span>
                  </button>
                </h3>
                <div
                  className={`grid transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-6 text-lg leading-relaxed text-muted">{item.answer}</p>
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
