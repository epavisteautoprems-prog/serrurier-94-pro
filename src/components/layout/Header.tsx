import Link from "next/link";
import { SITE_CONFIG } from "@/lib/constants";
import { KeyIcon, PhoneIcon } from "@/components/ui/Icons";
import { MobileMenu } from "@/components/layout/MobileMenu";

const NAV = [
  { href: "/urgence-serrurier", label: "Urgence" },
  { href: "/ouverture-porte", label: "Ouverture de porte" },
  { href: "/blindage-porte", label: "Blindage" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/tarifs", label: "Tarifs" },
  { href: "/blog", label: "Conseils" },
  { href: "/contact", label: "Contact" },
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      <div className="hidden bg-brand-navy text-white md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-1.5 text-xs container-safe">
          <p>
            <span className="font-semibold">Urgence 24h/24 et 7j/7</span> · Intervention en {SITE_CONFIG.delai} dans tout le
            Val-de-Marne
          </p>
          <p className="text-white/85">Ouverture de porte dès 89 € · Devis gratuit avant intervention</p>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 md:py-3 container-safe">
        <Link href="/" className="flex min-w-0 items-center gap-2" aria-label={`${SITE_CONFIG.name} — accueil`}>
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-navy text-white shadow-sm sm:h-10 sm:w-10">
            <KeyIcon size={20} />
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-[15px] font-bold text-brand-navy sm:text-base">{SITE_CONFIG.name}</span>
            <span className="block truncate text-xs text-slate-600">Val-de-Marne (94)</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-700 lg:flex" aria-label="Navigation principale">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="relative py-1 transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-brand-orange after:transition-transform hover:text-brand-navy hover:after:scale-x-100">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            href={SITE_CONFIG.phoneHref}
            className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-3.5 py-2.5 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-orange-700 hover:shadow-lg sm:px-4 sm:text-base"
          >
            <PhoneIcon size={18} />
            <span className="whitespace-nowrap sm:hidden">Appeler</span>
            <span className="hidden whitespace-nowrap sm:inline">{SITE_CONFIG.phone}</span>
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
