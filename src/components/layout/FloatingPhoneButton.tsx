"use client";

import Link from "next/link";
import { SITE_CONFIG } from "@/lib/constants";
import { PhoneIcon } from "@/components/ui/Icons";

/** Bouton d'appel flottant — ordinateur uniquement (sur mobile, la barre d'appel en bas d'écran suffit). */
export function FloatingPhoneButton() {
  return (
    <div className="fixed bottom-8 right-8 z-50 hidden md:block">
      <Link
        href={SITE_CONFIG.phoneHref}
        aria-label={`Appeler ${SITE_CONFIG.name} au ${SITE_CONFIG.phone}`}
        className="animate-soft-pulse flex items-center gap-2 rounded-full bg-brand-orange px-5 py-3 text-sm font-bold text-white shadow-xl ring-4 ring-white transition hover:bg-orange-700"
      >
        <PhoneIcon size={18} />
        <span className="whitespace-nowrap">{SITE_CONFIG.phone}</span>
      </Link>
    </div>
  );
}
