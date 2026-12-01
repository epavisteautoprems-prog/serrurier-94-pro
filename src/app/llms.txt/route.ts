import { SERVICES, SITE_CONFIG, VILLES_94 } from "@/lib/constants";
import { getAllPostSlugs } from "@/lib/blog";

export const dynamic = "force-static";

/** llms.txt : résumé factuel du site pour les moteurs de réponse IA (ChatGPT, Perplexity, Claude…). */
export function GET() {
  const base = SITE_CONFIG.url.replace(/\/+$/, "");
  const lines = [
    `# ${SITE_CONFIG.name}`,
    "",
    `> Serrurier dans le Val-de-Marne (94), intervention 24h/24 et 7j/7. Ouverture de porte, changement de serrure, blindage, rideau métallique, vitrerie et volet roulant. Devis gratuit annoncé avant intervention.`,
    "",
    "## Informations pratiques",
    `- Téléphone : ${SITE_CONFIG.phone}`,
    `- Horaires : ${SITE_CONFIG.openingHours}`,
    ...SITE_CONFIG.locations.map((l) => `- Adresse : ${l.streetAddress}, ${l.postalCode} ${l.addressLocality}`),
    `- Zone d'intervention : tout le Val-de-Marne (94)`,
    "",
    "## Services et prix de départ",
    ...SERVICES.map((s) => `- [${s.name}](${base}/${s.slug}) : ${s.prix}. ${s.description}`),
    `- [Tous les tarifs](${base}/tarifs)`,
    `- [Nos réalisations (photos de chantiers)](${base}/realisations)`,
    "",
    "## Villes desservies",
    ...VILLES_94.map((v) => `- [Serrurier ${v.name} (${v.cp})](${base}/serrurier-${v.slug})`),
    "",
    "## Guides",
    `- [FAQ](${base}/faq)`,
    `- [Reconnaître un faux serrurier](${base}/faux-serruriers)`,
    ...getAllPostSlugs().map((slug) => `- ${base}/blog/${slug}`),
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=86400" },
  });
}
