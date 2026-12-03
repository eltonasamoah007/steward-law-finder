import Link from "next/link";
import AdinkraPattern from "@/components/AdinkraPattern";

export default function NotFound() {
  return (
    <main className="relative isolate overflow-hidden bg-navy-deep text-white">
      <AdinkraPattern id="404-pattern" className="-z-10 text-white/[0.05]" />
      <div className="mx-auto flex min-h-[80vh] max-w-7xl flex-col justify-center px-4 pb-24 pt-44 md:px-8">
        <p className="font-mono text-sm text-brand-light">Error 404</p>
        <h1 className="mt-4 font-display text-6xl font-extrabold tracking-[-0.035em] md:text-8xl">
          Not on the record.
        </h1>
        <p className="mt-5 max-w-md text-lg text-white/70">
          The page you are looking for does not exist yet, or has been moved.
        </p>
        <Link
          href="/"
          className="mt-10 w-fit rounded-xl bg-white px-6 py-3.5 font-semibold text-navy transition hover:bg-blue-50"
        >
          Back to homepage
        </Link>
      </div>
    </main>
  );
}
