import { testimonial } from "@/data/testimonial";
import Reveal from "@/components/Reveal";

export default function Testimonial() {
  return (
    <section className="bg-white py-28">
      <Reveal className="mx-auto max-w-5xl px-4 md:px-8">
        <svg aria-hidden viewBox="0 0 48 36" className="h-10 w-14 fill-brand">
          <path d="M0 36V21.6C0 9.6 6.4 2.4 19.2 0l2 4.8C14 6.8 10.6 10.8 10 16.8h9.2V36H0Zm26.8 0V21.6C26.8 9.6 33.2 2.4 46 0l2 4.8c-7.2 2-10.6 6-11.2 12H46V36H26.8Z" />
        </svg>
        <blockquote className="mt-8 font-display text-3xl font-semibold leading-[1.2] tracking-tight text-navy md:text-[44px]">
          {testimonial.quote}
        </blockquote>
        <div className="mt-10 flex items-center gap-4">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-navy font-display font-bold text-white">
            {testimonial.name.replace(/[^A-Za-z]/g, "").slice(0, 1) || "S"}
          </span>
          <div>
            <p className="font-semibold text-navy">{testimonial.name}</p>
            <p className="text-sm text-muted">{testimonial.role}</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
