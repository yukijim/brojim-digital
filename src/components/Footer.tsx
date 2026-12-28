"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/LanguageContext";
import { EMAIL, SUPPORT_URL, WHATSAPP_DISPLAY, whatsappLink } from "@/lib/site";

export default function Footer() {
  const { locale, t } = useLanguage();

  return (
    <footer data-has-whatsapp className="border-t border-white/10">
      <div className="wrap grid gap-10 py-14 text-[15px] leading-7 text-zinc-400 md:grid-cols-3">
        <div>
          <Image src="/brand/logo.png" alt="Brojim Digital" width={140} height={90} className="h-14 w-auto" />
          <p className="mt-4 max-w-xs">{t.footer.about}</p>
        </div>
        <div>
          <h2 className="font-semibold text-white">{t.footer.contact}</h2>
          <p className="mt-2">
            <a href={whatsappLink(locale)} target="_blank" rel="noopener noreferrer" className="link inline-block py-2">
              WhatsApp {WHATSAPP_DISPLAY}
            </a>
          </p>
          <p>
            <a href={`mailto:${EMAIL}`} className="link inline-block py-2">
              {EMAIL}
            </a>
          </p>
        </div>
        <div>
          <h2 className="font-semibold text-white">{t.footer.clientHeading}</h2>
          <p className="mt-2 max-w-xs">{t.footer.clientText}</p>
          <p>
            <a href={SUPPORT_URL} className="link inline-block py-2">
              {t.nav.portal}
            </a>
          </p>
        </div>
      </div>
      <p className="wrap pb-10 text-sm text-zinc-500">
        &copy; {new Date().getFullYear()} Brojim Digital. {t.footer.rights}
      </p>
    </footer>
  );
}
