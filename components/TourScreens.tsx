import { Bookmark, Copy, FileText, Flag, Sparkles } from "lucide-react";
import type { TourStep } from "@/data/tour";

/* Mock app screens for the product tour. Purely decorative (aria-hidden by the parent). */

function Frame({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white text-ink shadow-panel">
      <div className="flex items-center gap-3 border-b border-line bg-canvas px-5 py-3">
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
        </span>
        <span className="truncate text-xs font-medium text-muted">{title}</span>
      </div>
      <div className="flex flex-1 flex-col overflow-hidden p-6">{children}</div>
    </div>
  );
}

function Lines({ count, last = 60 }: { count: number; last?: number }) {
  return (
    <div className="flex-1 space-y-2 pt-1">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="h-2 rounded-full bg-slate-100" style={{ width: i === count - 1 ? `${last}%` : "100%" }} />
      ))}
    </div>
  );
}

function JudgmentScreen() {
  return (
    <Frame title="Republic v High Court; Ex parte Origin 8 Ltd">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] text-muted">[2020-2022] 1 SCGLR 119 · Supreme Court</p>
          <p className="mt-1 font-display text-lg font-bold leading-snug text-navy">
            Republic v High Court (Crim. Div. 9), Accra; Ex parte Origin 8 Ltd
          </p>
        </div>
        <span className="flex gap-2 text-muted">
          <Bookmark size={16} />
          <Copy size={16} />
        </span>
      </div>
      <div className="mt-6 space-y-5 text-[13px] leading-relaxed">
        <div className="flex gap-3">
          <span className="w-8 shrink-0 font-mono text-[11px] text-muted">[13]</span>
          <Lines count={3} />
        </div>
        <div className="relative -mx-3 flex gap-3 rounded-lg border-l-4 border-brand bg-blue-50 px-3 py-3">
          <span className="w-8 shrink-0 font-mono text-[11px] text-brand">[14]</span>
          <p className="text-ink/85">
            Certiorari will lie where there is an error of law patent on the face of the record, or where the
            court has acted in breach of the rules of natural justice. Such proceedings are a nullity.
          </p>
          <span className="absolute -top-2.5 right-3 rounded bg-brand px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
            Ratio
          </span>
        </div>
        <div className="flex gap-3">
          <span className="w-8 shrink-0 font-mono text-[11px] text-muted">[15]</span>
          <Lines count={4} last={45} />
        </div>
        <div className="flex gap-3">
          <span className="w-8 shrink-0 font-mono text-[11px] text-muted">[16]</span>
          <Lines count={3} last={70} />
        </div>
      </div>
    </Frame>
  );
}

const treatments = [
  { name: "Ansah v The Republic", court: "SC · 2024", label: "Followed", tone: "bg-green-100 text-green-800" },
  { name: "Boateng v NIB", court: "CA · 2023", label: "Applied", tone: "bg-green-100 text-green-800" },
  { name: "Mensah v Osei", court: "HC · 2023", label: "Distinguished", tone: "bg-amber-100 text-amber-800" },
  { name: "Quaye v Attorney-General", court: "SC · 2022", label: "Considered", tone: "bg-slate-100 text-slate-700" },
];

function CitatorScreen() {
  return (
    <Frame title="Citator · Ex parte Origin 8 Ltd">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-display text-lg font-bold text-navy">Ex parte Origin 8 Ltd</p>
          <p className="font-mono text-[11px] text-muted">[2020-2022] 1 SCGLR 119</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-800">
          <Flag size={12} className="fill-current" /> Good law
        </span>
      </div>
      {/* Citing count by year */}
      <div className="mt-6 rounded-xl border border-line p-4">
        <p className="text-xs font-semibold text-muted">Cited by 34 judgments</p>
        <div className="mt-3 flex h-16 items-end gap-1.5">
          {[3, 5, 4, 8, 6, 9, 12, 10].map((h, i) => (
            <span key={i} className="flex-1 rounded-t bg-brand/80" style={{ height: `${h * 8}%` }} />
          ))}
        </div>
      </div>
      <ul className="mt-4 divide-y divide-line text-[13px]">
        {treatments.map((t) => (
          <li key={t.name} className="flex items-center gap-3 py-2.5">
            <FileText size={14} className="text-muted" />
            <span className="flex-1 font-medium text-navy">{t.name}</span>
            <span className="text-[11px] text-muted">{t.court}</span>
            <span className={`rounded px-2 py-0.5 text-[11px] font-semibold ${t.tone}`}>{t.label}</span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

function StatuteScreen() {
  const points = [
    { year: "2019", label: "Enacted" },
    { year: "2021", label: "Amended", active: true },
    { year: "2024", label: "Amended" },
  ];
  return (
    <Frame title="Companies Act, 2019 (Act 992) · Section 190">
      <div className="flex items-center justify-between">
        <p className="font-display text-lg font-bold text-navy">Section 190: Duties of directors</p>
        <span className="rounded-lg border border-line px-2.5 py-1 font-mono text-[11px] text-navy">As at 12 Mar 2022</span>
      </div>
      {/* Amendment timeline */}
      <div className="relative mt-8 flex justify-between px-2">
        <span className="absolute inset-x-4 top-[7px] h-0.5 bg-line" />
        <span className="absolute left-4 top-[7px] h-0.5 w-1/2 bg-brand" />
        {points.map((p) => (
          <div key={p.year} className="relative flex flex-col items-center">
            <span
              className={`h-4 w-4 rounded-full border-2 ${p.active ? "border-brand bg-brand ring-4 ring-brand/20" : "border-brand bg-white"}`}
            />
            <span className="mt-2 font-mono text-[11px] font-semibold text-navy">{p.year}</span>
            <span className="text-[11px] text-muted">{p.label}</span>
          </div>
        ))}
      </div>
      <div className="mt-8 rounded-xl bg-canvas p-4 text-[13px] leading-relaxed text-ink/85">
        (1) A director shall act in good faith in the best interests of the company{" "}
        <del className="text-red-600/80">and its members</del>{" "}
        <ins className="rounded bg-green-100 px-1 text-green-800 no-underline">as a whole, having regard to the interests of its employees</ins>
        , and shall exercise the care, skill and diligence of a reasonably prudent director.
      </div>
      <div className="mt-4 flex gap-3 px-4 text-[13px] text-ink/60">
        <span>(2)</span>
        <Lines count={2} last={55} />
      </div>
    </Frame>
  );
}

function AiScreen() {
  return (
    <Frame title="Steward AI">
      <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-navy px-4 py-2.5 text-[13px] text-white">
        When will certiorari lie against a decision of the High Court?
      </p>
      <div className="mt-4 flex gap-3">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand text-white">
          <Sparkles size={14} />
        </span>
        <p className="text-[13px] leading-relaxed text-ink/85">
          Certiorari lies where there is an error of law patent on the face of the record
          <sup className="mx-0.5 rounded bg-brand px-1 font-mono text-[9px] text-white">1</sup>, or where the court
          breached the rules of natural justice
          <sup className="mx-0.5 rounded bg-brand px-1 font-mono text-[9px] text-white">2</sup>. It is not a substitute
          for an appeal.
        </p>
      </div>
      <div className="mt-5 space-y-2">
        {[
          ["1", "Ex parte Origin 8 Ltd", "¶ 14"],
          ["2", "Article 132, 1992 Constitution", "Art. 132"],
        ].map(([n, src, pin]) => (
          <div key={n} className="flex items-center gap-3 rounded-lg border border-line px-3 py-2 text-[12px]">
            <span className="rounded bg-brand px-1.5 font-mono text-[10px] text-white">{n}</span>
            <span className="flex-1 font-medium text-navy">{src}</span>
            <span className="font-mono text-muted">{pin}</span>
          </div>
        ))}
      </div>
      <div className="mt-auto flex items-center gap-3 rounded-xl border border-line px-4 py-3 text-[13px] text-muted">
        Ask a follow-up question…
        <span className="ml-auto flex h-7 w-7 items-center justify-center rounded-lg bg-navy text-white">
          <Sparkles size={13} />
        </span>
      </div>
    </Frame>
  );
}

export const tourScreens: Record<TourStep["id"], () => React.ReactElement> = {
  judgment: JudgmentScreen,
  citator: CitatorScreen,
  statute: StatuteScreen,
  ai: AiScreen,
};
