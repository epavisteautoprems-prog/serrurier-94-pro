import Link from "next/link";
import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";
import { localBusinessJsonLd } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { Realisations } from "@/components/home/Realisations";
import { REALISATIONS, REALISATION_CATEGORIES } from "@/lib/realisations";
import { PhoneIcon } from "@/components/ui/Icons";

const PAGE_PATH = "/realisations" as const;

export function generateMetadata(): Metadata {
  return buildMetadata({
    title: "Nos réalisations : portes blindées, serrures, rideaux métalliques (94)",
    description: `${REALISATIONS.length} photos réelles de nos chantiers dans le Val-de-Marne : portes blindées, serrures, rideaux métalliques, vitrines, portes de cave et de local. Devis gratuit.`,
    path: PAGE_PATH,
  });
}

export default function Page() {
  const base = SITE_CONFIG.url.replace(/\/+$/, "");
  const pageUrl = `${base}${PAGE_PATH}`;

  return (
    <div className="bg-white">
      <JsonLd data={localBusinessJsonLd({ pageUrl })} />
      <BreadcrumbSchema items={[{ name: "Nos réalisations", path: PAGE_PATH }]} />

      <div className="mx-auto max-w-6xl px-4 pt-10 container-safe">
        <nav className="text-xs text-slate-600">
          <Link className="hover:underline" href="/">
            Accueil
          </Link>{" "}
          <span aria-hidden="true">›</span> <span>Nos réalisations</span>
        </nav>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Nos réalisations dans le Val-de-Marne
        </h1>
        <p className="mt-4 max-w-3xl text-base text-slate-700">
          Toutes les photos de cette page sont de vrais chantiers réalisés par {SITE_CONFIG.name} : portes blindées,
          serrures, rideaux métalliques, vitrines, portes de cave, de garage et de locaux professionnels. Les numéros de rue et les
          éléments personnels de nos clients ont été floutés.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {REALISATION_CATEGORIES.map((c) => (
            <a
              key={c.key}
              href={`#${c.key}`}
              className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-800 transition hover:border-brand-navy hover:text-brand-navy"
            >
              {c.label}
            </a>
          ))}
        </div>
      </div>

      {REALISATION_CATEGORIES.map((c) => {
        const items = REALISATIONS.filter((r) => r.service === c.key);
        if (items.length === 0) return null;
        return (
          <div key={c.key} id={c.key} className="scroll-mt-24">
            <Realisations
              title={`${c.label} (${items.length})`}
              intro={
                c.href === "/contact"
                  ? "Fourniture et pose sur mesure, devis gratuit sur place."
                  : "Photos réelles de nos interventions."
              }
              items={items}
              limit={items.length}
              showCta={false}
              showAllLink={false}
            />
          </div>
        );
      })}

      <div className="mx-auto max-w-6xl px-4 pb-14 container-safe">
        <div className="rounded-3xl bg-brand-navy p-8 text-white">
          <h2 className="text-2xl font-bold tracking-tight">Un projet ou une urgence ?</h2>
          <p className="mt-3 max-w-2xl text-white/90">
            Porte blindée, serrure, rideau métallique ou porte de cave : devis gratuit, prix annoncé avant les travaux.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={SITE_CONFIG.phoneHref}
              className="btn-shine inline-flex items-center justify-center gap-2 rounded-xl bg-brand-orange px-6 py-4 font-bold text-white"
            >
              <PhoneIcon size={18} />
              Appeler le {SITE_CONFIG.phone}
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl border border-white/30 px-6 py-4 font-semibold"
            >
              Demander un devis
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
