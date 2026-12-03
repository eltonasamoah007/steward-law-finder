import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Search } from "lucide-react";
import { popularSearches, searchFilters } from "@/data/search";
import { stats } from "@/data/stats";
import AdinkraPattern from "@/components/AdinkraPattern";
import CountUp from "@/components/CountUp";

// Staggered entrance on page load (pure CSS, no JS needed)
const enter = (delay: number) => ({
  className: "motion-safe:animate-[fadeUp_0.9s_cubic-bezier(0.16,1,0.3,1)_both]",
  style: { animationDelay: `${delay}ms` },
});

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-navy-deep text-white">
      {/* Photo with a slow settle-in zoom */}
      <Image
        src="/images/guides/court.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-center motion-safe:animate-[heroZoom_2.8s_cubic-bezier(0.16,1,0.3,1)_both]"
      />
      {/* Navy overlay: strongest on the left, where the text sits */}
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy-deep via-navy-deep/90 to-navy/55" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-linear-to-t from-navy-deep to-transparent" />
      <AdinkraPattern
        id="hero-pattern"
        className="-z-10 text-white/[0.06] [mask-image:linear-gradient(to_left,black,transparent_60%)]"
      />

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pb-16 pt-40 md:px-8">
        <p {...enter(0)} className={`${enter(0).className} flex items-center gap-3 text-sm font-medium text-brand-light`}>
          <span className="h-px w-10 bg-brand-light" />
          Legal research for Ghana
        </p>

        <h1
          {...enter(100)}
          className={`${enter(100).className} mt-6 max-w-4xl font-display text-[52px] font-extrabold leading-[0.95] tracking-[-0.035em] sm:text-7xl lg:text-[96px]`}
        >
          Ghana&apos;s law,
          <br />
          found in <span className="text-brand-light">seconds.</span>
        </h1>

        <p {...enter(200)} className={`${enter(200).className} mt-7 max-w-xl text-lg leading-relaxed text-white/75`}>
          Judgments, statutes, practice guides and templates, with a citator that tells you if a case is
          still good law.
        </p>

        {/* Search */}
        <form
          action="/search"
          role="search"
          {...enter(300)}
          className={`${enter(300).className} mt-10 flex max-w-3xl flex-col gap-2 rounded-2xl bg-white p-2 shadow-panel sm:flex-row sm:items-center`}
        >
          <div className="relative flex items-center sm:border-r sm:border-line">
            <select
              name="type"
              aria-label="Content type"
              className="h-12 w-full cursor-pointer appearance-none bg-transparent pl-4 pr-10 text-sm font-semibold text-navy outline-none sm:w-auto"
            >
              {searchFilters.map((f) => (
                <option key={f.value} value={f.value}>
                  {f.label}
                </option>
              ))}
            </select>
            <ChevronDown size={16} className="pointer-events-none absolute right-3 text-muted" />
          </div>
          <div className="flex flex-1 items-center gap-3 px-3">
            <Search size={20} className="shrink-0 text-muted" />
            <input
              type="search"
              name="q"
              aria-label="Search Ghanaian law"
              placeholder="Case name, citation, statute or question"
              className="h-12 w-full bg-transparent text-base text-ink outline-none placeholder:text-muted"
            />
          </div>
          <button
            type="submit"
            className="h-12 rounded-xl bg-brand px-7 text-sm font-semibold text-white transition hover:bg-brand-dark"
          >
            Search
          </button>
        </form>

        <div {...enter(400)} className={`${enter(400).className} mt-5 flex flex-wrap items-center gap-2 text-sm`}>
          <span className="mr-1 text-white/60">Try:</span>
          {popularSearches.map((term) => (
            <Link
              key={term}
              href={`/search?q=${encodeURIComponent(term)}`}
              className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-white/85 backdrop-blur transition hover:border-white/40 hover:bg-white/10"
            >
              {term}
            </Link>
          ))}
        </div>
      </div>

      {/* Stats band */}
      <div className="border-t border-white/10 bg-navy-deep/60 backdrop-blur-md">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 px-4 md:grid-cols-4 md:px-8">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`py-6 ${i > 0 ? "md:border-l md:border-white/10 md:pl-8" : ""} ${i % 2 === 1 ? "border-l border-white/10 pl-6 md:pl-8" : ""}`}
            >
              <dt className="text-sm text-white/60">{stat.label}</dt>
              <dd className="mt-1 font-display text-3xl font-bold tracking-tight md:text-4xl">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
