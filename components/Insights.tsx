import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { insights } from "@/data/insights";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";

export default function Insights() {
  const [lead, ...rest] = insights;
  return (
    <section className="border-t border-line bg-white py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="Insights" title="From the Steward desk." />
          <Link href="/insights" className="group inline-flex items-center gap-2 font-semibold text-navy hover:text-brand">
            All articles <ArrowRight size={16} className="transition group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          {/* Lead article */}
          <Reveal>
            <Link href={`/insights/${lead.slug}`} className="group block">
              {lead.image && (
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-navy">
                  <Image
                    src={lead.image}
                    alt={lead.imageAlt ?? ""}
                    fill
                    sizes="(min-width: 1024px) 55vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-[1.03]"
                  />
                </div>
              )}
              <p className="mt-6 text-sm font-semibold text-brand">
                {lead.category} <span className="text-muted">· {lead.readTime}</span>
              </p>
              <h3 className="mt-2 font-display text-3xl font-bold leading-tight tracking-tight text-navy transition group-hover:text-brand">
                {lead.title}
              </h3>
              <p className="mt-3 text-lg leading-relaxed text-muted">{lead.excerpt}</p>
            </Link>
          </Reveal>

          {/* Article list */}
          <ul className="divide-y divide-line border-y border-line">
            {rest.map((post, i) => (
              <Reveal key={post.slug} as="li" delay={i * 100}>
                <Link href={`/insights/${post.slug}`} className="group flex gap-6 py-7">
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-brand">
                      {post.category} <span className="font-normal text-muted">· {post.date}</span>
                    </p>
                    <h3 className="mt-2 font-display text-xl font-bold leading-snug tracking-tight text-navy transition group-hover:text-brand">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted">{post.excerpt}</p>
                  </div>
                  <ArrowUpRight
                    size={22}
                    className="mt-1 shrink-0 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                  />
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
