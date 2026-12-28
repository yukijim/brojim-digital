"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { whatsappLink } from "@/lib/site";

export default function WhatsAppButton({ className = "" }: { className?: string }) {
  const { locale, t } = useLanguage();
  return (
    <a href={whatsappLink(locale)} target="_blank" rel="noopener noreferrer" className={`btn btn-gold ${className}`}>
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.5 20.5l1.3-4.4A8.5 8.5 0 1 1 8 19.3z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 8.6c-.3 3 3.200 6.700 6.300 6.500l.7-1.700-2-1.100-1 .9c-1-.5-1.700-1.200-2.200-2.200l.9-1-1-2z" />
      </svg>
      {t.cta.whatsapp}
    </a>
  );
}
