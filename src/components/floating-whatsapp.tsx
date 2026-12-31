"use client";

import { useEffect, useState } from "react";
import { WA } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("inicio");
    if (!hero) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      { threshold: 0.05 },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={WA.cita}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp a Sammys spa estilistas"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-5 right-4 z-40 inline-flex h-14 min-w-14 items-center justify-center gap-2 rounded-full bg-[#1f7a4d] px-4 text-white shadow-[0_12px_30px_-8px_rgba(0,0,0,0.55)] ring-2 ring-white/70 transition-all duration-300 hover:bg-[#196540] sm:bottom-6 sm:right-6 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <WhatsAppIcon className="h-7 w-7" />
      <span className="hidden pr-1 text-sm font-bold sm:inline">WhatsApp</span>
    </a>
  );
}
