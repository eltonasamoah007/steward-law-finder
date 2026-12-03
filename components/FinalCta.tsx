import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AdinkraPattern from "@/components/AdinkraPattern";
import Reveal from "@/components/Reveal";

export default function FinalCta() {
  return (
    <section className="relative isolate overflow-hidden bg-brand py-28 text-white">
      <AdinkraPattern id="cta-pattern" size={72} className="-z-10 text-white/[0.12]" />
      <div className="absolute inset-0 -z-10 bg-linear-to-br from-brand via-brand to-navy" style={{ opacity: 0.85 }} />

      <Reveal className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <h2 className="max-w-3xl font-display text-5xl font-extrabold leading-[0.95] tracking-[-0.035em] md:text-[80px]">
            Find the law.
            <br />
            Make the argument.
          </h2>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Link
              href="/signup"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-4 font-semibold text-navy transition hover:-translate-y-0.5 hover:shadow-panel"
            >
              Start your free trial
              <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </Link>
            <Link
              href="/demo"
              className="inline-flex items-center justify-center rounded-xl border border-white/40 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
            >
              Book a demo
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
