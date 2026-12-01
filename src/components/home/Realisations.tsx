import Image from "next/image";
import Link from "next/link";
import { REALISATIONS, type Realisation } from "@/lib/realisations";
import { SITE_CONFIG } from "@/lib/constants";
import { PhoneIcon } from "@/components/ui/Icons";

type Props = {
  title?: string;
  intro?: string;
  items?: readonly Realisation[];
  limit?: number;
  showCta?: boolean;
  /** true = intégré dans une page qui a déjà son conteneur */
  embedded?: boolean;
  /** lien « Voir toutes nos réalisations » */
  showAllLink?: boolean;
};

export function Realisations({
  title = "Nos dernières réalisations dans le Val-de-Marne",
  intro = "De vraies photos de nos chantiers : portes blindées, serrures et cylindres posés chez nos clients du 94.",
  items = REALISATIONS,
  limit = 8,
  showCta = true,
  embedded = false,
  showAllLink = true,
}: Props) {
  const list = items.slice(0, limit);
  if (list.length === 0) return null;

  return (
    <section className={embedded ? "mt-12" : "bg-white"}>
      <div className={embedded ? "" : "mx-auto max-w-6xl px-4 py-12 container-safe"}>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{title}</h2>
        <p className="mt-3 max-w-2xl text-sm text-slate-700 sm:text-base">{intro}</p>

        <div className="mt-8 grid grid-flow-dense grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {list.map((r) => (
            <figure
              key={r.src}
              className={`group overflow-hidden rounded-2xl bg-slate-100 ring-1 ring-slate-200 ${r.wide ? "col-span-2" : ""}`}
            >
              <div className={`relative ${r.wide ? "aspect-[3/2]" : "aspect-[3/4]"}`}>
                <Image
                  src={r.src}
                  alt={r.alt}
                  fill
                  sizes={r.wide ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
                  className="object-cover transition duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="px-3 py-2 text-xs font-medium text-slate-700 sm:text-sm">{r.caption}</figcaption>
            </figure>
          ))}
        </div>

        {showAllLink ? (
          <p className="mt-6 text-center">
            <Link href="/realisations" className="inline-flex items-center gap-1 font-semibold text-brand-navy hover:underline">
              Voir toutes nos réalisations ({REALISATIONS.length} chantiers) →
            </Link>
          </p>
        ) : null}

        {showCta ? (
          <div className="mt-8 flex flex-col items-start gap-3 rounded-2xl bg-brand-bg p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-800 sm:text-base">
              <strong>Un projet de porte blindée ou de serrure ?</strong> Devis gratuit, prix annoncé avant les travaux.
            </p>
            <div className="flex w-full gap-2 sm:w-auto">
              <Link
                href={SITE_CONFIG.phoneHref}
                className="btn-shine inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand-orange px-5 py-3 text-sm font-bold text-white hover:bg-orange-700 sm:flex-none"
              >
                <PhoneIcon size={16} />
                <span className="whitespace-nowrap">{SITE_CONFIG.phone}</span>
              </Link>
              <Link
                href="/blindage-porte"
                className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-900"
              >
                Blindage
              </Link>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
