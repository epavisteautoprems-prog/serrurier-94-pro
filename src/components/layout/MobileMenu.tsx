"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { SERVICES, SITE_CONFIG, VILLES_94 } from "@/lib/constants";
import { ChevronDownIcon, PhoneIcon } from "@/components/ui/Icons";

const PAGES = [
  { href: "/urgence-serrurier", label: "Urgence serrurier 24h/24" },
  { href: "/realisations", label: "Nos réalisations (photos)" },
  { href: "/tarifs", label: "Nos tarifs" },
  { href: "/blog", label: "Conseils & guides" },
  { href: "/faq", label: "Questions fréquentes" },
  { href: "/contact", label: "Contact & devis" },
] as const;

/** Menu mobile plein écran (rendu dans <body> pour ne pas être enfermé dans l'en-tête). */
export function MobileMenu() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [section, setSection] = useState<"services" | "villes" | null>("services");

  useEffect(() => setMounted(true), []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const groups = [
    { key: "services" as const, label: "Nos services", items: SERVICES.map((s) => ({ href: `/${s.slug}`, label: s.name })) },
    {
      key: "villes" as const,
      label: "Villes du Val-de-Marne",
      items: VILLES_94.slice(0, 20).map((v) => ({ href: `/serrurier-${v.slug}`, label: v.name })),
    },
  ];

  const panel = (
    <>
      <div
        className={`fixed inset-0 z-[90] bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setOpen(false)}
        aria-hidden
      />
      <div
        id="menu-mobile"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`fixed inset-y-0 right-0 z-[100] flex w-[min(88vw,360px)] flex-col bg-white shadow-2xl transition-transform duration-300 ease-out lg:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between bg-brand-navy px-5 py-4 text-white">
          <span className="text-lg font-bold">Menu</span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-2xl leading-none"
            aria-label="Fermer le menu"
          >
            ×
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto px-4 py-3" aria-label="Menu mobile">
          {groups.map((g) => (
            <div key={g.key} className="border-b border-slate-100 py-1">
              <button
                type="button"
                className="flex w-full items-center justify-between py-3 text-left text-base font-semibold text-brand-navy"
                aria-expanded={section === g.key}
                onClick={() => setSection(section === g.key ? null : g.key)}
              >
                {g.label}
                <ChevronDownIcon size={18} className={`transition-transform duration-200 ${section === g.key ? "rotate-180" : ""}`} />
              </button>
              <div
                className={`grid transition-all duration-300 ${
                  section === g.key ? "grid-rows-[1fr] pb-2 opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  {g.items.map((it) => (
                    <Link
                      key={it.href}
                      href={it.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-3 py-2.5 text-[15px] text-slate-800 active:bg-slate-50"
                    >
                      {it.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))}
          {PAGES.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              onClick={() => setOpen(false)}
              className="block border-b border-slate-100 py-3.5 text-base font-semibold text-brand-navy"
            >
              {p.label}
            </Link>
          ))}
        </nav>
        <div className="border-t border-slate-100 p-4" style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}>
          <a
            href={SITE_CONFIG.phoneHref}
            className="flex items-center justify-center gap-2 rounded-xl bg-brand-orange py-3.5 text-base font-bold text-white shadow"
          >
            <PhoneIcon size={18} />
            Appeler le {SITE_CONFIG.phone}
          </a>
          <p className="mt-2 text-center text-xs text-slate-500">Urgence 24h/24 · Devis gratuit</p>
        </div>
      </div>
    </>
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-slate-100 text-brand-navy lg:hidden"
        aria-label="Ouvrir le menu"
        aria-expanded={open}
        aria-controls="menu-mobile"
      >
        <span className="flex flex-col gap-1.5">
          <span className="h-0.5 w-5 rounded bg-current" />
          <span className="h-0.5 w-5 rounded bg-current" />
          <span className="h-0.5 w-3.5 rounded bg-current" />
        </span>
      </button>
      {mounted ? createPortal(panel, document.body) : null}
    </>
  );
}
