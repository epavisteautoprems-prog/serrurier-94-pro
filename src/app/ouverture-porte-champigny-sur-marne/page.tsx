import type { Metadata } from "next";
import { OuverturePorteLocale } from "@/components/geo/OuverturePorteLocale";
import { buildMetadata } from "@/lib/seo";

export const dynamic = "force-static";

const PATH = "/ouverture-porte-champigny-sur-marne";

export function generateMetadata(): Metadata {
  return buildMetadata({
    title: "Ouverture de porte Champigny-sur-Marne (94500) | 24h/24",
    description:
      "Porte claquée ou clés perdues à Champigny-sur-Marne ? Serrurier 24h/24, intervention 20–30 min, dès 89 €, prix annoncé avant intervention. Appelez maintenant.",
    path: PATH,
  });
}

export default function Page() {
  return (
    <OuverturePorteLocale
      ville="Champigny-sur-Marne"
      villeSlug="champigny-sur-marne"
      path={PATH}
      delai="20 à 30 minutes"
      intro="Bloqué dehors à Champigny-sur-Marne ? Nous intervenons du Plant au centre-ville jusqu’à Cœuilly, en 20 à 30 minutes en général. Pavillon ou appartement, une porte claquée s’ouvre le plus souvent sans casse, et le prix est toujours annoncé avant de commencer."
      situations={[
        "Porte d’entrée de pavillon claquée avec les clés à l’intérieur, fréquent dans les quartiers pavillonnaires.",
        "Porte d’appartement fermée à clé et clés perdues, dans les résidences proches de la gare RER A de Champigny.",
        "Clé cassée dans le cylindre ou serrure bloquée.",
        "Portail ou porte de garage bloqué sur une maison.",
        "Porte endommagée après une tentative d’effraction : mise en sécurité immédiate.",
      ]}
      conseils={[
        "Pour une maison, dites-nous si un portail fermé à clé précède la porte d’entrée.",
        "La circulation sur l’A4 et la D4 peut varier : nous vous annonçons un délai réaliste au téléphone.",
        "Vous avez perdu vos clés ? Faites changer le cylindre le jour même : c’est la seule protection réelle.",
        "Demandez toujours le prix avant l’intervention et une facture détaillée.",
      ]}
      voisines={[
        { name: "Saint-Maur-des-Fossés", slug: "saint-maur-des-fosses" },
        { name: "Le Perreux-sur-Marne", slug: "le-perreux-sur-marne" },
        { name: "Chennevières-sur-Marne", slug: "chennevieres-sur-marne" },
        { name: "Joinville-le-Pont", slug: "joinville-le-pont" },
        { name: "Villiers-sur-Marne", slug: "villiers-sur-marne" },
      ]}
      faq={[
        { q: "En combien de temps arrivez-vous à Champigny-sur-Marne ?", a: "En général 20 à 30 minutes. Le délai exact est annoncé au téléphone selon le quartier et la circulation." },
        { q: "Combien coûte une ouverture de porte claquée ?", a: "À partir de 89 € en journée pour une porte claquée. Le prix est confirmé sur place avant toute intervention, selon la porte et la serrure." },
        { q: "Intervenez-vous la nuit et le week-end ?", a: "Oui, 24h/24 et 7j/7, y compris les jours fériés." },
        { q: "Pouvez-vous ouvrir une porte blindée ?", a: "Oui. Selon le niveau de sécurité, la méthode et le prix diffèrent : nous vous les expliquons avant de commencer." },
      ]}
    />
  );
}
