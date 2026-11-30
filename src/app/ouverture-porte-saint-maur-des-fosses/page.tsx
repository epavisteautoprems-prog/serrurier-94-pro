import type { Metadata } from "next";
import { OuverturePorteLocale } from "@/components/geo/OuverturePorteLocale";
import { buildMetadata } from "@/lib/seo";

export const dynamic = "force-static";

const PATH = "/ouverture-porte-saint-maur-des-fosses";

export function generateMetadata(): Metadata {
  return buildMetadata({
    title: "Ouverture de porte Saint-Maur-des-Fossés (94100) | 24h/24",
    description:
      "Porte claquée ou clés perdues à Saint-Maur-des-Fossés ? Serrurier local rue Bourdignon, intervention 10–20 min, dès 89 €, prix annoncé avant intervention.",
    path: PATH,
  });
}

export default function Page() {
  return (
    <OuverturePorteLocale
      ville="Saint-Maur-des-Fossés"
      villeSlug="saint-maur-des-fosses"
      path={PATH}
      delai="10 à 20 minutes"
      intro="Vous êtes bloqué dehors à Saint-Maur-des-Fossés ? Notre adresse est au 14 rue Bourdignon : nous sommes sur place en 10 à 20 minutes en général, de La Varenne à Adamville en passant par Le Parc et les bords de Marne. Une porte simplement claquée s’ouvre le plus souvent sans casse, et le prix est toujours annoncé avant de commencer."
      situations={[
        "Porte d’entrée de pavillon claquée avec les clés à l’intérieur, très courant dans les quartiers résidentiels de La Varenne et du Parc.",
        "Porte d’appartement fermée à clé et clés perdues, dans les résidences autour des gares RER A (Saint-Maur–Créteil, Le Parc de Saint-Maur, Champigny, La Varenne–Chennevières).",
        "Clé cassée dans le cylindre ou serrure qui tourne dans le vide.",
        "Porte qui ne ferme plus après une tentative d’effraction : mise en sécurité immédiate.",
        "Portail ou porte de garage bloqué sur une maison individuelle.",
      ]}
      conseils={[
        "Si la porte est seulement claquée, ne forcez pas la poignée et ne tentez pas de glisser une carte : vous risquez d’abîmer la gâche et de rendre l’ouverture plus coûteuse.",
        "Pour une maison, indiquez-nous si un portail ou une porte de jardin fermée à clé précède la porte d’entrée.",
        "Vous avez perdu vos clés avec votre adresse ? Faites changer le cylindre le jour même : c’est la seule protection réelle.",
        "Demandez toujours le prix avant l’intervention et une facture détaillée : c’est le meilleur moyen d’éviter les arnaques au serrurier.",
      ]}
      voisines={[
        { name: "Créteil", slug: "creteil" },
        { name: "Joinville-le-Pont", slug: "joinville-le-pont" },
        { name: "Champigny-sur-Marne", slug: "champigny-sur-marne" },
        { name: "Bonneuil-sur-Marne", slug: "bonneuil-sur-marne" },
        { name: "Maisons-Alfort", slug: "maisons-alfort" },
      ]}
      faq={[
        { q: "En combien de temps arrivez-vous à Saint-Maur-des-Fossés ?", a: "En général 10 à 20 minutes, car notre adresse est rue Bourdignon. Le délai exact est annoncé au téléphone selon le quartier et la circulation." },
        { q: "Combien coûte une ouverture de porte claquée ?", a: "À partir de 89 € en journée pour une porte claquée. Le prix est confirmé sur place avant toute intervention, selon la porte et la serrure." },
        { q: "Intervenez-vous la nuit et le week-end ?", a: "Oui, 24h/24 et 7j/7, y compris les jours fériés." },
        { q: "Pouvez-vous ouvrir une porte blindée ?", a: "Oui. Selon le niveau de sécurité, la méthode et le prix diffèrent : nous vous les expliquons avant de commencer." },
      ]}
    />
  );
}
