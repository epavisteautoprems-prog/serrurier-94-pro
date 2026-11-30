import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/constants";
import { AwardIcon, CheckIcon, ClockIcon, PhoneIcon, ShieldIcon } from "@/components/ui/Icons";

const PRICES = [
  { label: "Ouverture de porte", price: "dès 89 €" },
  { label: "Changement de serrure", price: "dès 149 €" },
  { label: "Blindage de porte", price: "dès 890 €" },
] as const;

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#141b6b] via-brand-navy to-[#283593] text-white">
      <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-8 sm:pb-16 sm:pt-14 container-safe">
        <div className="grid items-center gap-10 md:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white ring-1 ring-white/15">
              <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden />
              Disponible maintenant · 24h/24 et 7j/7
            </p>

            <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Serrurier dans le Val-de-Marne (94),{" "}
              <span className="text-orange-300">chez vous en {SITE_CONFIG.delai}</span>
            </h1>
            <p className="mt-4 max-w-xl text-base text-white/85 sm:text-lg">
              Porte claquée, clé perdue, serrure bloquée ou effraction : un artisan local intervient vite, annonce le prix
              avant de commencer et vous remet une facture détaillée.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-brand-orange px-6 py-4 text-lg font-bold text-white shadow-lg shadow-black/20 transition hover:bg-orange-700"
              >
                <PhoneIcon size={22} />
                <span className="whitespace-nowrap">Appeler le {SITE_CONFIG.phone}</span>
              </Link>
              <Link
                href="#devis"
                className="inline-flex items-center justify-center rounded-xl bg-white/10 px-6 py-4 text-base font-semibold text-white ring-1 ring-white/30 transition hover:bg-white/15"
              >
                Devis gratuit en 2 min
              </Link>
            </div>

            <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-white/90 sm:flex sm:flex-wrap sm:gap-x-6">
              <li className="flex items-center gap-2">
                <AwardIcon size={18} className="text-orange-300" />
                {`${SITE_CONFIG.experienceYears} ans d’expérience`}
              </li>
              <li className="flex items-center gap-2">
                <CheckIcon size={18} className="text-orange-300" />
                {SITE_CONFIG.interventionsCount.toLocaleString("fr-FR")}+ interventions
              </li>
              <li className="flex items-center gap-2">
                <ShieldIcon size={18} className="text-orange-300" />
                Certifié A2P
              </li>
              <li className="flex items-center gap-2">
                <ClockIcon size={18} className="text-orange-300" />
                Devis gratuit
              </li>
            </ul>
          </div>

          <div className="relative hidden md:block">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl ring-1 ring-white/20">
              <Image
                src="/realisations/porte-blindee-bleue-val-de-marne.webp"
                alt="Porte blindée bleue posée par Serrurier 94 Pro dans le Val-de-Marne"
                fill
                priority
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover"
              />
              <p className="absolute bottom-3 left-3 rounded-full bg-black/55 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                Une de nos réalisations · Val-de-Marne
              </p>
            </div>

            <div className="absolute -bottom-6 -left-10 w-80 rounded-2xl bg-white p-4 text-slate-900 shadow-xl ring-1 ring-black/5">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Prix annoncés à l&apos;avance</p>
              <ul className="mt-2 space-y-1.5 text-sm">
                {PRICES.map((p) => (
                  <li key={p.label} className="flex items-center justify-between gap-3">
                    <span>{p.label}</span>
                    <span className="font-bold text-brand-navy">{p.price}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <ul className="mt-8 grid gap-2 rounded-2xl bg-white/5 p-4 text-sm ring-1 ring-white/10 md:hidden">
          {PRICES.map((p) => (
            <li key={p.label} className="flex items-center justify-between gap-3">
              <span className="text-white/85">{p.label}</span>
              <span className="font-bold text-white">{p.price}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
