import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, Download, GraduationCap, Scale } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";

function TileLink({ href, label, light = false }: { href: string; label: string; light?: boolean }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 text-sm font-semibold ${light ? "text-white" : "text-navy"}`}
    >
      {label}
      <span
        className={`flex h-7 w-7 items-center justify-center rounded-full transition group-hover:translate-x-1 ${
          light ? "bg-white text-navy" : "bg-navy text-white"
        }`}
      >
        <ArrowRight size={14} />
      </span>
    </Link>
  );
}

const audiences = [
  { icon: GraduationCap, title: "Students", text: "Case briefs and reading lists for exams and moots." },
  { icon: Scale, title: "Practitioners", text: "Citator, templates and saved research folders." },
  { icon: Building2, title: "Institutions", text: "Team seats, shared folders and usage reports." },
];

export default function FeatureTiles() {
  return (
    <section className="bg-canvas py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Everything in one place"
            title={
              <>
                More than a case <span className="text-brand">database.</span>
              </>
            }
          />
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {/* Guides tile: light, with photos */}
          <Reveal className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-white">
            <div className="p-8 md:p-10">
              <h3 className="font-display text-3xl font-bold tracking-tight text-navy">Practice guides</h3>
              <p className="mt-3 max-w-md text-muted">
                Plain-language overviews of employment, contract, land and litigation, each linked to the
                leading authorities.
              </p>
              <div className="mt-6">
                <TileLink href="/guides" label="Browse guides" />
              </div>
            </div>
            <div className="relative mt-auto grid h-64 grid-cols-2 gap-2 px-8 md:px-10">
              {[
                ["/images/guides/employment.png", "Employment"],
                ["/images/guides/building.png", "Property"],
              ].map(([src, label], i) => (
                <div
                  key={label}
                  className={`relative overflow-hidden rounded-t-2xl transition duration-500 ${
                    i === 0 ? "group-hover:-translate-y-2" : "translate-y-6 group-hover:translate-y-2"
                  }`}
                >
                  <Image src={src} alt="" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
                  <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-navy backdrop-blur">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Templates tile: dark, with a document mock */}
          <Reveal delay={120} className="group flex flex-col overflow-hidden rounded-3xl bg-navy text-white">
            <div className="p-8 md:p-10">
              <h3 className="font-display text-3xl font-bold tracking-tight">Court-ready templates</h3>
              <p className="mt-3 max-w-md text-white/70">
                Tenancy agreements, deeds of assignment, employment contracts and more. Fill in the
                blanks and download.
              </p>
              <div className="mt-6">
                <TileLink href="/templates" label="Browse templates" light />
              </div>
            </div>
            <div aria-hidden className="mt-auto px-8 md:px-10">
              <div className="translate-y-4 rounded-t-2xl bg-white p-6 text-ink transition duration-500 group-hover:translate-y-0">
                <div className="flex items-center justify-between">
                  <p className="font-display text-sm font-bold text-navy">TENANCY AGREEMENT</p>
                  <Download size={16} className="text-brand" />
                </div>
                <p className="mt-4 text-[13px] leading-loose text-ink/75">
                  This agreement is made on{" "}
                  <span className="rounded bg-blue-100 px-2 py-0.5 font-medium text-brand">3 December 2026</span> between{" "}
                  <span className="rounded bg-blue-100 px-2 py-0.5 font-medium text-brand">Landlord name</span> of{" "}
                  <span className="rounded border border-dashed border-brand/50 px-2 py-0.5 text-muted">address</span> and{" "}
                  <span className="rounded border border-dashed border-brand/50 px-2 py-0.5 text-muted">Tenant name</span>.
                </p>
                <ol className="mt-5 space-y-3 border-t border-line pt-5 text-[13px] text-ink/75">
                  <li>
                    <span className="font-semibold text-navy">1. Premises.</span> The landlord lets the property at{" "}
                    <span className="rounded border border-dashed border-brand/50 px-2 py-0.5 text-muted">property address</span>.
                  </li>
                  <li>
                    <span className="font-semibold text-navy">2. Term.</span> For a period of{" "}
                    <span className="rounded bg-blue-100 px-2 py-0.5 font-medium text-brand">2 years</span> from the date above.
                  </li>
                  <li>
                    <span className="font-semibold text-navy">3. Rent.</span> GH₵{" "}
                    <span className="rounded border border-dashed border-brand/50 px-2 py-0.5 text-muted">amount</span> per month, payable in advance.
                  </li>
                </ol>
              </div>
            </div>
          </Reveal>

          {/* Wide audiences tile */}
          <Reveal delay={60} className="rounded-3xl border border-line bg-white p-8 md:p-10 lg:col-span-2">
            <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:items-center">
              <div>
                <h3 className="font-display text-3xl font-bold tracking-tight text-navy">Built for every seat.</h3>
                <div className="mt-6">
                  <TileLink href="/pricing" label="See plans" />
                </div>
              </div>
              <ul className="grid gap-4 sm:grid-cols-3">
                {audiences.map(({ icon: Icon, title, text }) => (
                  <li key={title} className="rounded-2xl bg-canvas p-5 transition hover:-translate-y-1 hover:bg-blue-50">
                    <Icon size={22} className="text-brand" strokeWidth={1.75} />
                    <p className="mt-4 font-display text-lg font-bold text-navy">{title}</p>
                    <p className="mt-1 text-sm text-muted">{text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
