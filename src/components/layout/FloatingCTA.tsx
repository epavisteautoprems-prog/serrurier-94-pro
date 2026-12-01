import Link from "next/link";
import { SITE_CONFIG } from "@/lib/constants";
import { PhoneIcon } from "@/components/ui/Icons";

/** Barre d'appel fixe en bas d'écran — mobile uniquement. */
export function FloatingCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 backdrop-blur md:hidden">
      <div className="mx-auto flex max-w-6xl items-center gap-2 px-3 py-2.5" style={{ paddingBottom: "max(0.625rem, env(safe-area-inset-bottom))" }}>
        <Link
          href={SITE_CONFIG.phoneHref}
          className="btn-shine flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand-orange px-4 py-3 text-base font-bold text-white shadow-sm"
        >
          <PhoneIcon size={18} />
          <span className="whitespace-nowrap">Appeler · {SITE_CONFIG.phone}</span>
        </Link>
        <Link
          href="/#devis"
          className="rounded-xl border border-slate-300 px-3 py-3 text-sm font-semibold text-slate-900"
        >
          Devis
        </Link>
      </div>
    </div>
  );
}
