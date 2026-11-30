import type { Metadata } from "next";
import { OuverturePorteLocale } from "@/components/geo/OuverturePorteLocale";
import { buildMetadata } from "@/lib/seo";

export const dynamic = "force-static";

const PATH = "/ouverture-porte-le-perreux-sur-marne";

export function generateMetadata(): Metadata {
  return buildMetadata({
    title: "Ouverture de porte Le Perreux-sur-Marne (94170) | 24h/24",
    description:
      "Porte claquée ou clés perdues au Perreux-sur-Marne ? Serrurier local avenue Ledru-Rollin, intervention 10–20 min, dès 89 €, prix annoncé avant intervention.",
    path: PATH,
  });
}

export default function Page() {
  return (
    <OuverturePorteLocale
      ville="Le Perreux-sur-Marne"
      villeSlug="le-perreux-sur-marne"
      path={PATH}
      delai="10 à 20 minutes"
      intro="Bloqué devant votre porte au Perreux-sur-Marne ? Notre adresse est au 71 avenue Ledru-Rollin : nous intervenons en général en 10 à 20 minutes, du centre-ville aux bords de Marne. Au Perreux, la plupart des appels concernent des portes d’entrée de maison : une porte claquée s’ouvre le plus souvent sans casse, et le prix est annoncé avant de commencer."
      situations={[
        "Porte d’entrée de pavillon claquée en sortant, clés restées à l’intérieur : la situation la plus fréquente dans cette ville très pavillonnaire.",
        "Clés perdues en revenant de la gare RER E (Nogent–Le Perreux) ou des commerces du centre.",
        "Porte d’appartement fermée à clé dans les petites résidences du centre-ville.",
        "Serrure grippée ou clé qui ne tourne plus, fréquent sur les portes anciennes exposées à l’humidité près de la Marne.",
        "Portail ou porte de garage bloqué.",
      ]}
      conseils={[
        "Sur une porte de maison ancienne, ne forcez pas : le bois et la serrure peuvent s’abîmer et rendre l’ouverture plus chère.",
        "Si un portail fermé à clé précède votre porte, dites-le dès l’appel pour que le technicien vienne avec le bon matériel.",
        "Après une perte de clés, faites remplacer le cylindre : une clé retrouvée par quelqu’un d’autre peut servir pendant des années.",
        "Exigez un prix annoncé avant intervention et une facture détaillée : c’est ce qui distingue un serrurier sérieux.",
      ]}
      voisines={[
        { name: "Nogent-sur-Marne", slug: "nogent-sur-marne" },
        { name: "Bry-sur-Marne", slug: "bry-sur-marne" },
        { name: "Champigny-sur-Marne", slug: "champigny-sur-marne" },
        { name: "Fontenay-sous-Bois", slug: "fontenay-sous-bois" },
        { name: "Joinville-le-Pont", slug: "joinville-le-pont" },
      ]}
      faq={[
        { q: "En combien de temps arrivez-vous au Perreux-sur-Marne ?", a: "En général 10 à 20 minutes, car notre adresse est avenue Ledru-Rollin. Le délai exact est annoncé au téléphone." },
        { q: "Combien coûte l’ouverture d’une porte claquée ?", a: "À partir de 89 € en journée. Le prix est confirmé sur place avant toute intervention, selon la porte et la serrure." },
        { q: "Intervenez-vous la nuit et le week-end ?", a: "Oui, 24h/24 et 7j/7, y compris les jours fériés." },
        { q: "Ouvrez-vous aussi les portails et portes de garage ?", a: "Oui. Précisez le type de fermeture au téléphone pour que nous venions avec le bon matériel." },
      ]}
    />
  );
}
