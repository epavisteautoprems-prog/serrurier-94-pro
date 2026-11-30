import { ClockIcon, FileIcon, ShieldIcon, AwardIcon } from "@/components/ui/Icons";
import { SITE_CONFIG } from "@/lib/constants";

export function TrustBar() {
  const items = [
    { Icon: ClockIcon, title: `Intervention en ${SITE_CONFIG.delai}`, desc: "Dans tout le Val-de-Marne (94)" },
    { Icon: FileIcon, title: "Prix annoncé avant travaux", desc: "Devis gratuit, facture détaillée" },
    { Icon: ShieldIcon, title: "Certifié A2P", desc: "Serrures et cylindres haute sécurité" },
    { Icon: AwardIcon, title: `${SITE_CONFIG.experienceYears} ans d'expérience`, desc: `${SITE_CONFIG.interventionsCount.toLocaleString("fr-FR")}+ interventions dans le 94` },
  ] as const;

  return (
    <section className="border-b border-slate-200 bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 px-4 py-6 lg:grid-cols-4 container-safe">
        {items.map(({ Icon, title, desc }) => (
          <div key={title} className="flex items-start gap-3 rounded-2xl p-2">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-orange-50 text-brand-orange">
              <Icon size={20} />
            </span>
            <span>
              <span className="block text-sm font-semibold text-slate-900">{title}</span>
              <span className="mt-0.5 block text-xs text-slate-600">{desc}</span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
