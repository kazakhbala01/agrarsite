import Link from "next/link";
import { ArrowRight, Mail, PhoneCall } from "lucide-react";

import { CONTACT_INFO, type Locale } from "@/lib/constants";
import { buildLocalePath } from "@/lib/utils";

type CTASectionProps = {
  lang: Locale;
  dictionary: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    contactLabels: {
      phone: string;
      email: string;
    };
  };
};

export function CTASection({ lang, dictionary }: CTASectionProps) {
  return (
    <section className="section-padding pt-0">
      <div className="container-shell">
        <div className="overflow-hidden rounded-[1.75rem] bg-slate-950 px-6 py-12 text-white sm:px-10 lg:px-14 lg:py-16 shadow-2xl shadow-slate-900/20">
          <div className="grid gap-8 lg:grid-cols-[1fr,0.8fr] lg:items-center">
            <div className="space-y-5">
              <span className="section-kicker bg-white/10 text-white/80">
                {dictionary.eyebrow}
              </span>
              <h2 className="section-title text-white">{dictionary.title}</h2>
              <p className="max-w-2xl text-base leading-8 text-white/75">
                {dictionary.description}
              </p>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href={`tel:${CONTACT_INFO.phone.replace(/[^\d+]/g, "")}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-950"
                >
                  <PhoneCall className="h-4 w-4" />
                  {dictionary.primaryCta}
                </Link>
                <Link
                  href={`/${lang}/catalog`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-white/20"
                >
                  {dictionary.secondaryCta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/10 p-5">
                <PhoneCall className="h-5 w-5 text-accent-400" />
                <div className="mt-4 text-sm uppercase tracking-[0.18em] text-white/55">
                  {dictionary.contactLabels.phone}
                </div>
                <div className="mt-2 font-heading text-xl font-bold">
                  {CONTACT_INFO.phone}
                </div>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/10 p-5">
                <Mail className="h-5 w-5 text-accent-400" />
                <div className="mt-4 text-sm uppercase tracking-[0.18em] text-white/55">
                  {dictionary.contactLabels.email}
                </div>
                <div className="mt-2 font-heading text-xl font-bold">
                  {CONTACT_INFO.email}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
