"use client";

import { useEffect, useState } from "react";
import { whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";

/**
 * Botão flutuante de WhatsApp. Aparece após o início da rolagem e se recolhe
 * quando a seção de contato (que já tem os botões completos) está visível.
 */
export function FloatingWhatsApp() {
  const [scrolled, setScrolled] = useState(false);
  const [contactVisible, setContactVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.35);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const contact = document.getElementById("contato");
    const io = contact
      ? new IntersectionObserver(([entry]) => setContactVisible(entry.isIntersecting), { threshold: 0.15 })
      : null;
    if (contact && io) io.observe(contact);

    return () => {
      window.removeEventListener("scroll", onScroll);
      io?.disconnect();
    };
  }, []);

  const visible = scrolled && !contactVisible;

  return (
    <a
      href={whatsappLink("sobrancelhas")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar pelo WhatsApp (abre em nova aba)"
      tabIndex={visible ? 0 : -1}
      className={`group fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 flex h-14 items-center gap-3 rounded-full bg-ink pl-5 pr-5 text-paper shadow-[0_10px_30px_-12px_rgb(36_33_31/0.55)] transition-[opacity,transform,background-color] duration-700 ease-[var(--ease-editorial)] hover:bg-cocoa sm:right-6 lg:bottom-8 lg:right-8 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <WhatsAppIcon className="size-5" />
      <span className="eyebrow !text-[0.68rem]">Agendar</span>
    </a>
  );
}
