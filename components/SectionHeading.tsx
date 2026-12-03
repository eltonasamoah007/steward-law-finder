type SectionHeadingProps = {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  tone?: "dark" | "light"; // light = on a navy background
  align?: "left" | "center";
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "dark",
  align = "left",
}: SectionHeadingProps) {
  const light = tone === "light";
  const center = align === "center";
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p
        className={`flex items-center gap-3 text-sm font-semibold ${center ? "justify-center" : ""} ${
          light ? "text-brand-light" : "text-brand"
        }`}
      >
        <span className={`h-px w-8 ${light ? "bg-brand-light" : "bg-brand"}`} />
        {eyebrow}
      </p>
      <h2
        className={`mt-4 font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] md:text-[56px] ${
          light ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-5 text-lg leading-relaxed ${light ? "text-white/70" : "text-muted"}`}>{description}</p>
      )}
    </div>
  );
}
