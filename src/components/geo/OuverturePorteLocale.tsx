import Link from "next/link";
import { SeoLandingShell } from "@/components/marketing/SeoLandingShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { SITE_CONFIG } from "@/lib/constants";
import { faqPageJsonLd, serviceJsonLd } from "@/lib/schema";
import { PhoneIcon } from "@/components/ui/Icons";

export type OuverturePorteLocaleProps = {
  ville: string;
  villeSlug: string;
  path: string;
  delai: string;
  /** Paragraphe d'introduction propre à la ville. */
  intro: string;
  /** Situations typiques dans cette ville (habitat, accès). */
  situations: readonly string[];
  /** Conseils locaux. */
  conseils: readonly string[];
  voisines: readonly { name: string; slug: string }[];
  faq: readonly { q: string; a: string }[];
};

export function OuverturePorteLocale(p: OuverturePorteLocaleProps) {
  const base = SITE_CONFIG.url.replace(/\/+$/, "");
  const location = SITE_CONFIG.locations.find((l) => l.addressLocality === p.ville);
  return (
    <SeoLandingShell title={`Ouverture de porte ${p.ville}`}>
      <JsonLd
        data={serviceJsonLd({
          pageUrl: `${base}${p.path}`,
          name: `Ouverture de porte à ${p.ville}`,
          description: `Ouverture de porte claquée ou fermée à clé à ${p.ville}, 24h/24 et 7j/7, devis annoncé avant intervention.`,
          areaName: p.ville,
        })}
      />
      <JsonLd data={faqPageJsonLd(p.faq.map((x) => ({ question: x.q, answer: x.a })))} />
      <BreadcrumbSchema
        items={[
          { name: "Ouverture de porte", path: "/ouverture-porte" },
          { name: p.ville, path: p.path },
        ]}
      />

      <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        Ouverture de porte à {p.ville} — serrurier 24h/24
      </h1>
      <p className="mt-4 rounded-2xl border-2 border-brand-orange/50 bg-orange-50 px-4 py-3 text-center text-lg font-bold text-slate-900">
        Porte claquée ou clés perdues ? Intervention en {p.delai} à {p.ville}
      </p>
      <p className="mt-4 text-base leading-7 text-slate-700">{p.intro}</p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Link href={SITE_CONFIG.phoneHref} className="rounded-xl bg-brand-orange px-6 py-4 text-center text-lg font-bold text-white shadow-md">
          <PhoneIcon size={18} className="mr-1.5 inline -mt-0.5" /><span className="whitespace-nowrap">{SITE_CONFIG.phone}</span>
        </Link>
        <Link href="/contact" className="rounded-xl border border-slate-300 px-6 py-4 text-center text-base font-semibold text-slate-900">
          Demander un rappel →
        </Link>
      </div>

      <section className="mt-10">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">Combien coûte une ouverture de porte à {p.ville} ?</h2>
        <p className="mt-3 text-sm leading-7 text-slate-700">
          L’ouverture d’une porte claquée commence <strong>dès 89 €</strong> en journée. Le prix dépend surtout de deux choses :
          la porte est-elle simplement <strong>claquée</strong> (le pêne s’est refermé) ou <strong>fermée à clé</strong>, et
          s’agit-il d’une porte standard ou <strong>blindée / multipoints</strong>. Le tarif est annoncé au téléphone puis
          confirmé sur place <strong>avant</strong> toute intervention. Détail des prix : <Link className="font-semibold text-brand-navy hover:underline" href="/tarifs">nos tarifs</Link>.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">Les situations les plus fréquentes à {p.ville}</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-sm leading-7 text-slate-700">
          {p.situations.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">Comment se passe l’intervention</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-6 text-sm leading-7 text-slate-700">
          <li><strong>Au téléphone</strong> : vous décrivez la porte (claquée ou fermée à clé, blindée ou non). Nous annonçons un prix et un délai.</li>
          <li><strong>Sur place</strong> : le technicien vérifie la configuration et confirme le prix avant de commencer.</li>
          <li><strong>Ouverture</strong> : technique sans casse privilégiée quand la porte est claquée ; sinon, les options vous sont expliquées.</li>
          <li><strong>Après</strong> : si les clés sont perdues ou volées, nous conseillons de changer le cylindre (voir <Link className="font-semibold text-brand-navy hover:underline" href="/changement-serrure">changement de serrure</Link>). Facture détaillée remise pour l’assurance.</li>
        </ol>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">Nos conseils pour {p.ville}</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-sm leading-7 text-slate-700">
          {p.conseils.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        {location ? (
          <p className="mt-4 text-sm leading-7 text-slate-700">
            Notre adresse à {p.ville} : <strong>{location.streetAddress}, {location.postalCode} {location.addressLocality}</strong>.
          </p>
        ) : null}
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">Questions fréquentes</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {p.faq.map((x) => (
            <details key={x.q} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <summary className="cursor-pointer list-none text-sm font-semibold text-slate-900">{x.q}</summary>
              <p className="mt-3 text-sm text-slate-700">{x.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-semibold text-slate-900">Aussi à proximité</h2>
        <p className="mt-2 text-sm text-slate-700">
          <Link className="font-semibold text-brand-navy hover:underline" href={`/serrurier-${p.villeSlug}`}>Serrurier {p.ville}</Link>
          {p.voisines.map((v) => (
            <span key={v.slug}>
              {" · "}
              <Link className="font-semibold text-brand-navy hover:underline" href={`/serrurier-${v.slug}`}>Serrurier {v.name}</Link>
            </span>
          ))}
          {" · "}
          <Link className="font-semibold text-brand-navy hover:underline" href="/ouverture-porte">Ouverture de porte dans le 94</Link>
        </p>
      </section>
    </SeoLandingShell>
  );
}
