import { steps } from "@/data/steps";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";

export default function HowItWorks() {
  return (
    <section className="bg-white py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <Reveal className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="How it works"
            title={
              <>
                From question to
                <br />
                citation in <span className="text-brand">three steps.</span>
              </>
            }
          />
          <p className="max-w-sm text-lg leading-relaxed text-muted">
            Built around the way research is actually done in chambers, not the way a search engine
            thinks.
          </p>
        </Reveal>

        <ol className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
          {steps.map((step, i) => (
            <Reveal key={step.title} as="li" delay={i * 120} className="group relative bg-white p-8 md:p-10">
              {/* Progress bar fills on hover */}
              <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-brand transition-transform duration-500 group-hover:scale-x-100" />
              <span className="font-display text-7xl font-extrabold tracking-tighter text-line transition-colors duration-500 group-hover:text-brand/15">
                0{i + 1}
              </span>
              <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-navy">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{step.description}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
