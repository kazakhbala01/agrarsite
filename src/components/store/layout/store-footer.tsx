import Link from "next/link";

import {
  CONTACT_INFO,
  NAV_LINKS,
  SOCIAL_LINKS,
  type Locale,
} from "@/lib/constants";
import { buildLocalePath } from "@/lib/utils";

type StoreFooterProps = {
  lang: Locale;
  dictionary: {
    nav: Record<(typeof NAV_LINKS)[number]["key"], string>;
    footer: {
      description: string;
      rights: string;
      sections: {
        navigation: string;
        contact: string;
        social: string;
      };
    };
  };
};

export function StoreFooter({ lang, dictionary }: StoreFooterProps) {
  return (
    <footer
      id="contact"
      className="border-t border-slate-200/70 bg-slate-950 py-16 text-slate-200"
    >
      <div className="container-shell grid gap-12 lg:grid-cols-[1.3fr,0.8fr,0.8fr,0.8fr]">
        <div className="max-w-md space-y-5">
          <div>
            <div className="font-heading text-2xl font-extrabold">AgroElite</div>
            <div className="mt-3 text-sm leading-7 text-slate-400">
              {dictionary.footer.description}
            </div>
          </div>
          <div className="space-y-1 text-sm text-slate-400">
            <div>{CONTACT_INFO.address}</div>
            <div>{CONTACT_INFO.phone}</div>
            <div>{CONTACT_INFO.email}</div>
            <div>{CONTACT_INFO.workHours}</div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            {dictionary.footer.sections.navigation}
          </div>
          <div className="flex flex-col gap-3 text-sm">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.key}
                href={buildLocalePath(lang, link.href)}
                className="text-slate-300 transition-colors hover:text-white"
              >
                {dictionary.nav[link.key]}
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            {dictionary.footer.sections.contact}
          </div>
          <div className="space-y-3 text-sm text-slate-300">
            <a
              href={`tel:${CONTACT_INFO.phone.replace(/[^\d+]/g, "")}`}
              className="block transition-colors hover:text-white"
            >
              {CONTACT_INFO.phone}
            </a>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="block transition-colors hover:text-white"
            >
              {CONTACT_INFO.email}
            </a>
          </div>
        </div>

        <div className="space-y-4">
          <div className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            {dictionary.footer.sections.social}
          </div>
          <div className="flex flex-col gap-3 text-sm">
            <a href={SOCIAL_LINKS.whatsapp} className="text-slate-300 transition-colors hover:text-white">
              WhatsApp
            </a>
            <a href={SOCIAL_LINKS.telegram} className="text-slate-300 transition-colors hover:text-white">
              Telegram
            </a>
            <a href={SOCIAL_LINKS.instagram} className="text-slate-300 transition-colors hover:text-white">
              Instagram
            </a>
            <a href={SOCIAL_LINKS.facebook} className="text-slate-300 transition-colors hover:text-white">
              Facebook
            </a>
          </div>
        </div>
      </div>

      <div className="container-shell mt-12 border-t border-slate-800 pt-6 text-sm text-slate-500">
        {dictionary.footer.rights}
      </div>
    </footer>
  );
}
