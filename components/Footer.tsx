import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { contactDetails, copyrightText, footerColumns, socialLinks } from "@/data/footer";
import Logo from "@/components/Logo";

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-white">
      <div className="mx-auto max-w-7xl px-4 pt-20 md:px-8">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-5 max-w-xs text-white/60">
              Ghanaian legal research for students, practitioners and institutions.
            </p>
            <ul className="mt-8 space-y-1.5 text-sm text-white/60">
              <li>{contactDetails.address}</li>
              <li>
                <a href={`mailto:${contactDetails.email}`} className="hover:text-white">
                  {contactDetails.email}
                </a>
              </li>
              <li>{contactDetails.phone}</li>
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
            {footerColumns.map((column) => (
              <nav key={column.id} aria-label={column.title}>
                <h2 className="text-sm font-semibold text-white">{column.title}</h2>
                <ul className="mt-5 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-sm text-white/55 transition hover:text-white">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {/* Oversized wordmark */}
        <p
          aria-hidden
          className="mt-20 select-none bg-linear-to-b from-white/15 to-transparent bg-clip-text font-display text-[22vw] font-extrabold leading-[0.9] tracking-[-0.06em] pt-4 text-transparent lg:text-[260px]"
        >
          steward
        </p>

        <div className="flex flex-col gap-4 border-t border-white/10 py-8 text-sm text-white/50 md:flex-row md:items-center md:justify-between">
          <p>{copyrightText}</p>
          <ul className="flex gap-6">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition hover:text-white"
                >
                  {link.label} <ArrowUpRight size={13} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
