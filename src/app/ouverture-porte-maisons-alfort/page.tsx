import type { Metadata } from "next";
import { OuverturePorteLocale } from "@/components/geo/OuverturePorteLocale";
import { buildMetadata } from "@/lib/seo";

export const dynamic = "force-static";

const PATH = "/ouverture-porte-maisons-alfort";

export function generateMetadata(): Metadata {
  return buildMetadata({
    title: "Ouverture de porte Maisons-Alfort (94700) | 24h/24",
    description:
      "Porte claquée ou clés perdues à Maisons-Alfort ? Serrurier 24h/24, intervention 15–20 min, dès 89 €, prix annoncé avant intervention. Appelez maintenant.",
    path: PATH,
  });
}

export default function Page() {
  return (
    <OuverturePorteLocale
      ville="Maisons-Alfort"
      villeSlug="maisons-alfort"
      path={PATH}
      delai="15 à 20 minutes"
      intro="Porte claquée ou clés perdues à Maisons-Alfort ? Nous intervenons de Charentonneau aux Juilliottes en passant par Alfort, en 15 à 20 minutes en général grâce à l’accès rapide par l’A86. Une porte claquée s’ouvre le plus souvent sans casse, et le prix est toujours annoncé avant de commencer."
      situations={[
        "Porte d’appartement claquée près des stations Maisons-Alfort–Stade ou Les Juilliottes (métro 8).",
        "Clés perdues autour de la gare RER D Maisons-Alfort–Alfortville.",
        "Porte de pavillon fermée à clé avec les clés à l’intérieur.",
        "Clé cassée dans le cylindre ou serrure qui tourne dans le vide.",
        "Sécurisation après un sinistre ou une tentative d’effraction.",
      ]}
      conseils={[
        "Donnez-nous l’accès exact (code, interphone, étage) pour gagner du temps.",
        "Si la porte est seulement claquée, ne forcez pas la poignée : vous risquez d’abîmer la gâche.",
        "Après un sinistre, gardez des photos et la facture détaillée pour votre assurance.",
        "Demandez toujours le prix avant l’intervention et une facture détaillée.",
      ]}
      voisines={[
        { name: "Créteil", slug: "creteil" },
        { name: "Alfortville", slug: "alfortville" },
        { name: "Charenton-le-Pont", slug: "charenton-le-pont" },
        { name: "Saint-Maur-des-Fossés", slug: "saint-maur-des-fosses" },
        { name: "Ivry-sur-Seine", slug: "ivry-sur-seine" },
      ]}
      faq={[
        { q: "En combien de temps arrivez-vous à Maisons-Alfort ?", a: "En général 15 à 20 minutes. Le délai exact est annoncé au téléphone selon le quartier et la circulation." },
        { q: "Combien coûte une ouverture de porte claquée ?", a: "À partir de 89 € en journée pour une porte claquée. Le prix est confirmé sur place avant toute intervention, selon la porte et la serrure." },
        { q: "Intervenez-vous la nuit et le week-end ?", a: "Oui, 24h/24 et 7j/7, y compris les jours fériés." },
        { q: "Pouvez-vous ouvrir une porte blindée ?", a: "Oui. Selon le niveau de sécurité, la méthode et le prix diffèrent : nous vous les expliquons avant de commencer." },
      ]}
    />
  );
}
