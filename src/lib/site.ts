import type { Locale } from "./translations";

export const SITE_URL = "https://brojimdigital.tech";
export const SUPPORT_URL = "https://support.brojimdigital.tech";
export const ASK_URL = "https://ask.brojimdigital.tech";
export const EMAIL = "hello@brojimdigital.tech";
export const WHATSAPP_DISPLAY = "018-357 7910";
const WHATSAPP_NUMBER = "60183577910";

const WHATSAPP_MESSAGE: Record<Locale, string> = {
  ms: "Hi Brojim Digital, saya nak tanya pasal website / sistem untuk bisnes saya.",
  en: "Hi Brojim Digital, I'd like to ask about a website / system for my business.",
};

export function whatsappLink(locale: Locale) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE[locale])}`;
}
