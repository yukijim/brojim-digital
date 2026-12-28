"use client";

import { useEffect, useState } from "react";
import WhatsAppButton from "@/components/WhatsAppButton";

/** Phone and tablet only: keeps WhatsApp in thumb reach, except where a WhatsApp button is already on screen. */
export default function StickyWhatsApp() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      setShown(visible.size === 0);
    });
    document.querySelectorAll("[data-has-whatsapp]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div
      inert={!shown}
      className={`pointer-events-none fixed bottom-[max(1rem,env(safe-area-inset-bottom))] inset-x-4 z-40 flex justify-center transition-[opacity,translate] duration-200 lg:hidden ${
        shown ? "" : "translate-y-4 opacity-0"
      }`}
    >
      <WhatsAppButton className="pointer-events-auto shadow-[0_6px_24px_rgba(0,0,0,0.7)]" />
    </div>
  );
}
