import type { Metadata } from "next";
import { OuverturePorteLocale } from "@/components/geo/OuverturePorteLocale";
import { buildMetadata } from "@/lib/seo";

export const dynamic = "force-static";

const PATH = "/ouverture-porte-creteil";

export function generateMetadata(): Metadata {
  return buildMetadata({
    title: "Ouverture de porte Créteil (94000) | 24h/24",
    description:
      "Porte claquée ou clés perdues à Créteil ? Serrurier 24h/24, intervention 15–20 min, dès 89 €, prix annoncé avant intervention. Appelez maintenant.",
    path: PATH,
  });
}

export default function Page() {
  return (
    <OuverturePorteLocale
      ville="Créteil"
      villeSlug="creteil"
      path={PATH}
      delai="15 à 20 minutes"
      intro="Bloqué dehors à Créteil ? Nous intervenons dans toute la ville, du centre au Mont-Mesly en passant par le Palais et les abords de Créteil Soleil, en 15 à 20 minutes en général. Une porte simplement claquée s’ouvre le plus souvent sans casse, et le prix est toujours annoncé avant de commencer."
      situations={[
        "Porte d’appartement claquée dans une résidence autour de Créteil Soleil, avec interphone et code d’accès à franchir.",
        "Clés perdues près des stations Créteil–Préfecture ou Créteil–Université (métro 8), ou de Créteil Pompadour (RER D).",
        "Porte fermée à clé et clé restée à l’intérieur, côté serrure multipoints.",
        "Clé cassée dans le cylindre ou serrure qui tourne dans le vide.",
        "Porte endommagée après une tentative d’effraction : mise en sécurité immédiate.",
      ]}
      conseils={[
        "En résidence, donnez-nous le code d’accès, le bâtiment et l’étage : on gagne de précieuses minutes.",
        "Aux heures de pointe, la circulation sur l’A86 et la RN406 peut allonger le délai : nous vous annonçons un délai réaliste au téléphone.",
        "Si la porte est seulement claquée, ne forcez pas la poignée et ne glissez pas de carte : vous risquez d’abîmer la gâche.",
        "Demandez toujours le prix avant l’intervention et une facture détaillée : c’est le meilleur moyen d’éviter les arnaques.",
      ]}
      voisines={[
        { name: "Maisons-Alfort", slug: "maisons-alfort" },
        { name: "Saint-Maur-des-Fossés", slug: "saint-maur-des-fosses" },
        { name: "Bonneuil-sur-Marne", slug: "bonneuil-sur-marne" },
        { name: "Alfortville", slug: "alfortville" },
        { name: "Choisy-le-Roi", slug: "choisy-le-roi" },
      ]}
      faq={[
        { q: "En combien de temps arrivez-vous à Créteil ?", a: "En général 15 à 20 minutes. Le délai exact est annoncé au téléphone selon le quartier et la circulation." },
        { q: "Combien coûte une ouverture de porte claquée ?", a: "À partir de 89 € en journée pour une porte claquée. Le prix est confirmé sur place avant toute intervention, selon la porte et la serrure." },
        { q: "Intervenez-vous la nuit et le week-end ?", a: "Oui, 24h/24 et 7j/7, y compris les jours fériés." },
        { q: "Pouvez-vous ouvrir une porte blindée ?", a: "Oui. Selon le niveau de sécurité, la méthode et le prix diffèrent : nous vous les expliquons avant de commencer." },
      ]}
    />
  );
}
