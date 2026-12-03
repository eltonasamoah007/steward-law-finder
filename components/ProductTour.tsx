"use client";

import { useEffect, useRef, useState } from "react";
import { tourSteps } from "@/data/tour";
import { tourScreens } from "@/components/TourScreens";
import SectionHeading from "@/components/SectionHeading";
import AdinkraPattern from "@/components/AdinkraPattern";

/**
 * Scroll-driven tour: on large screens the app screen stays pinned on the right
 * and changes as each step on the left scrolls through the middle of the viewport.
 * On small screens each step shows its own screen inline.
 */
export default function ProductTour() {
  const [active, setActive] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    stepRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative isolate bg-navy-deep py-28 text-white">
      <AdinkraPattern id="tour-pattern" className="-z-10 text-white/[0.04]" />

      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading
          tone="light"
          eyebrow="Inside Steward"
          title={
            <>
              Research tools you
              <br />
              <span className="text-brand-light">won&apos;t find elsewhere.</span>
            </>
          }
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          {/* Steps */}
          <div className="relative">
            {/* Progress rail */}
            <div className="absolute bottom-0 left-0 top-0 hidden w-px bg-white/10 lg:block">
              <div
                className="w-px bg-brand-light transition-all duration-500"
                style={{ height: `${((active + 1) / tourSteps.length) * 100}%` }}
              />
            </div>

            {tourSteps.map((step, i) => {
              const Screen = tourScreens[step.id];
              return (
                <div
                  key={step.id}
                  ref={(el) => {
                    stepRefs.current[i] = el;
                  }}
                  data-index={i}
                  className="flex flex-col justify-center py-10 lg:min-h-[70vh] lg:py-0 lg:pl-12"
                >
                  <div className={`transition-opacity duration-500 ${i === active ? "lg:opacity-100" : "lg:opacity-35"}`}>
                    <p className="font-mono text-sm text-brand-light">
                      0{i + 1} · {step.eyebrow}
                    </p>
                    <h3 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight md:text-4xl">
                      {step.title}
                    </h3>
                    <p className="mt-4 max-w-md text-lg leading-relaxed text-white/70">{step.description}</p>
                  </div>
                  {/* Inline screen on small screens */}
                  <div aria-hidden className="mt-8 h-[420px] lg:hidden">
                    <Screen />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pinned screen (large screens) */}
          <div aria-hidden className="hidden lg:block">
            <div className="sticky top-[calc(50vh-210px)] h-[440px]">
              {tourSteps.map((step, i) => {
                const Screen = tourScreens[step.id];
                return (
                  <div
                    key={step.id}
                    className={`absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      i === active
                        ? "translate-y-0 scale-100 opacity-100"
                        : i < active
                          ? "-translate-y-6 scale-[0.97] opacity-0"
                          : "translate-y-6 scale-[0.97] opacity-0"
                    }`}
                  >
                    <Screen />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
