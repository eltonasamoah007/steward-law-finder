import Link from "next/link";

/** Diamond-and-ring mark (echoes the Adinkra texture) plus the wordmark. */
export default function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const light = tone === "light";
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="Steward Law Finder home">
      <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden>
        <rect width="36" height="36" rx="9" className={light ? "fill-white" : "fill-navy"} />
        <circle cx="18" cy="18" r="10" fill="none" strokeWidth="1.6" className={light ? "stroke-navy/30" : "stroke-white/30"} />
        <path d="M18 9 27 18 18 27 9 18Z" className="fill-brand" />
        <circle cx="18" cy="18" r="2.6" className={light ? "fill-white" : "fill-navy"} />
      </svg>
      <span
        className={`font-display text-[19px] font-extrabold tracking-tight ${light ? "text-white" : "text-navy"}`}
      >
        steward
      </span>
    </Link>
  );
}
