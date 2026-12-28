"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import WhatsAppButton from "@/components/WhatsAppButton";
import { useLanguage } from "@/lib/LanguageContext";
import { SUPPORT_URL } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();

  const links = [
    { href: "#projek", label: t.nav.work },
    { href: "#servis", label: t.nav.services },
    { href: "#cara-kerja", label: t.nav.process },
    { href: SUPPORT_URL, label: t.nav.portal },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/85 backdrop-blur-md">
      <div className="wrap flex items-center justify-between py-3">
        <Link href="/" onClick={() => setOpen(false)}>
          <Image src="/brand/logo.png" alt="Brojim Digital" width={140} height={90} preload className="h-11 w-auto" />
        </Link>

        <nav className="hidden items-center gap-7 text-[15px] text-zinc-300 lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="py-3 transition-colors hover:text-gold-bright">
              {l.label}
            </a>
          ))}
          <LangToggle />
          <WhatsAppButton className="btn-sm" />
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <LangToggle />
          <button
            type="button"
            aria-label={t.nav.menu}
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center text-zinc-100"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path strokeLinecap="round" d={open ? "M6 6l12 12M18 6L6 18" : "M4 8h16M4 16h16"} />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav id="menu" className="wrap flex flex-col border-t border-white/10 pb-6 pt-2 lg:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="border-b border-white/10 py-4 text-lg font-medium text-zinc-100"
            >
              {l.label}
            </a>
          ))}
          <WhatsAppButton className="mt-6" />
        </nav>
      )}
    </header>
  );
}

function LangToggle() {
  const { locale, setLocale } = useLanguage();
  return (
    <div className="flex text-sm font-semibold">
      {(["ms", "en"] as const).map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          aria-label={l === "ms" ? "Bahasa Melayu" : "English"}
          aria-pressed={locale === l}
          onClick={() => setLocale(l)}
          className={`min-h-11 px-2 transition-colors ${locale === l ? "text-gold-bright" : "text-zinc-400 hover:text-white"}`}
        >
          {l === "ms" ? "BM" : "EN"}
        </button>
      ))}
    </div>
  );
}
