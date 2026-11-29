"use client";

import { List, X } from "@phosphor-icons/react";
import { useState } from "react";
import { site, whatsappHref } from "@/lib/site";

const links = [
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#skills", label: "Skills" },
  { href: "#packages", label: "Packages" },
  { href: "#contact", label: "Contact" },
];

export function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-3 focus:py-2 focus:text-black"
      >
        Skip to content
      </a>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-4 sm:pt-4">
        <nav
          aria-label="Primary"
          className="pointer-events-auto flex w-full max-w-4xl items-center justify-between gap-3 rounded-2xl border border-white/12 bg-black/80 px-3.5 py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:px-4"
        >
          <a
            href="#top"
            className="title-3 text-white transition duration-300 ease-out-soft hover:text-accent"
          >
            {site.brand}
          </a>
          <div className="hidden items-center gap-1 lg:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="button-sm rounded-xl px-3 py-2 text-muted transition duration-300 ease-out-soft hover:bg-surface-3 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              data-cta="nav-whatsapp"
              className="button-sm ml-1 rounded-xl bg-white px-4 py-2.5 text-black transition duration-300 ease-out-soft hover:bg-white/90 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              WhatsApp
            </a>
          </div>
          <button
            type="button"
            className="rounded-xl p-2 text-white transition duration-300 ease-out-soft hover:bg-surface-3 lg:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} weight="bold" /> : <List size={22} weight="bold" />}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </nav>
      </header>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-30 bg-black/95 backdrop-blur-xl transition duration-500 ease-out-soft lg:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="flex h-full flex-col gap-2 px-6 pt-24">
          {links.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`heading-5 text-white transition duration-500 ease-out-soft ${
                open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
              style={{ transitionDelay: open ? `${Math.min(index * 60, 400)}ms` : "0ms" }}
            >
              {link.label}
            </a>
          ))}
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            data-cta="nav-whatsapp-mobile"
            onClick={() => setOpen(false)}
            className="button-md mt-6 inline-flex w-fit rounded-xl bg-white px-5 py-3 text-black transition duration-300 ease-out-soft hover:bg-white/90"
          >
            Message on WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
