"use client";

import { useEffect, useId, useRef, useState } from "react";
import { WA } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

const LINKS = [
  { href: "#servicios", label: "Servicios" },
  { href: "#ambiente", label: "Ambiente" },
  { href: "#ubicacion", label: "Ubicación" },
  { href: "#contacto", label: "Contacto" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? "border-b border-oro/25 bg-ciruela/85 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#inicio" className="flex min-h-11 items-center gap-3 text-crema">
          <span className="grid h-10 w-10 place-items-center rounded-full border border-oro/70 font-display text-xl italic text-oro" aria-hidden="true">
            S
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-[1.45rem] font-semibold tracking-wide">Sammys</span>
            <span className="mt-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-terra">spa estilistas</span>
          </span>
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="inline-flex min-h-11 items-center rounded-full px-4 text-sm font-medium text-crema/90 transition-colors hover:text-terra"
            >
              {l.label}
            </a>
          ))}
          <a
            href={WA.cita}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 inline-flex min-h-11 items-center gap-2 rounded-full bg-terra px-5 text-sm font-bold text-ciruela transition-colors hover:bg-crema"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Reservar cita
          </a>
        </nav>

        <button
          ref={buttonRef}
          type="button"
          className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-crema/30 text-crema md:hidden"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-4 w-6" aria-hidden="true">
            <span className={`absolute left-0 top-0 h-0.5 w-6 bg-current transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`} />
            <span className={`absolute left-0 top-[7px] h-0.5 w-6 bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 top-[14px] h-0.5 w-6 bg-current transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      <div id={menuId} hidden={!open} className="border-t border-oro/20 bg-ciruela md:hidden">
        <nav aria-label="Menú móvil" className="mx-auto flex max-w-6xl flex-col px-5 pb-6 pt-2">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center border-b border-crema/10 font-display text-2xl text-crema"
            >
              {l.label}
            </a>
          ))}
          <a
            href={WA.cita}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-terra px-6 font-bold text-ciruela"
          >
            <WhatsAppIcon />
            Reservar cita por WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}
