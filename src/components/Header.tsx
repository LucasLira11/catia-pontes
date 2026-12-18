"use client";

import { useEffect, useState } from "react";
import { site } from "@/config/site";
import { whatsappLink, instagramLink } from "@/lib/whatsapp";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "./icons";
import { navItems } from "@/config/nav";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Trava a rolagem e permite fechar com Esc quando o menu está aberto
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const ig = instagramLink();

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-700 ease-[var(--ease-editorial)] ${
          scrolled && !open
            ? "border-b border-ink/10 bg-paper/90 backdrop-blur-md"
            : "border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:h-[4.5rem] lg:px-12">
          <a href="#inicio" className="relative z-10" aria-label={`${site.brand.brandName} — início`} onClick={() => setOpen(false)}>
            <Logo />
          </a>

          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {navItems.slice(1).map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="eyebrow link-line !bg-[length:0%_1px] hover:!bg-[length:100%_1px]">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={whatsappLink("sobrancelhas")}
              target="_blank"
              rel="noopener noreferrer"
              className="eyebrow hidden min-h-11 items-center gap-2 bg-ink px-5 text-paper transition-colors duration-500 hover:bg-cocoa sm:inline-flex"
            >
              Agendar horário
            </a>
            <button
              type="button"
              className="relative z-10 -mr-2 inline-flex min-h-11 min-w-11 items-center gap-3 px-2 lg:hidden"
              aria-expanded={open}
              aria-controls="menu-mobile"
              onClick={() => setOpen((v) => !v)}
            >
              <span className="eyebrow">{open ? "Fechar" : "Menu"}</span>
              <span aria-hidden="true" className="relative block h-3 w-6">
                <span
                  className={`absolute left-0 h-px w-6 bg-current transition-transform duration-500 ease-[var(--ease-editorial)] ${
                    open ? "top-1.5 rotate-[20deg]" : "top-0.5"
                  }`}
                />
                <span
                  className={`absolute left-0 h-px bg-current transition-all duration-500 ease-[var(--ease-editorial)] ${
                    open ? "top-1.5 w-6 -rotate-[20deg]" : "top-2.5 w-4"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Menu mobile em tela cheia */}
      <div
        id="menu-mobile"
        className={`fixed inset-0 z-40 flex flex-col bg-sand transition-[opacity,visibility] duration-500 ease-[var(--ease-editorial)] lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
        aria-hidden={!open}
        inert={!open}
      >
        <nav aria-label="Menu" className="flex flex-1 flex-col justify-center px-6 pt-16">
          <ol className="space-y-1">
            {navItems.map((item, i) => (
              <li
                key={item.href}
                className={`transition-[opacity,transform] duration-700 ease-[var(--ease-editorial)] ${
                  open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                }`}
                style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
              >
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 py-2"
                >
                  <span className="folio w-6 text-sm text-taupe">0{i + 1}</span>
                  <span className="display text-[2.75rem] leading-none text-ink">{item.label}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="space-y-5 border-t border-ink/15 px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-6">
          <a
            href={whatsappLink("sobrancelhas")}
            target="_blank"
            rel="noopener noreferrer"
            className="eyebrow flex min-h-14 w-full items-center justify-center gap-3 bg-ink text-paper"
          >
            <WhatsAppIcon className="size-4" />
            Agendar horário
          </a>
          <div className="flex items-center justify-between text-sm text-taupe">
            <span>{site.brand.descriptor}</span>
            {ig && (
              <a href={ig} target="_blank" rel="noopener noreferrer" className="link-line text-ink">
                Instagram
              </a>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
