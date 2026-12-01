import type { Metadata } from "next";
import { OuverturePorteLocale } from "@/components/geo/OuverturePorteLocale";
import { buildMetadata } from "@/lib/seo";

export const dynamic = "force-static";

const PATH = "/ouverture-porte-vincennes";

export function generateMetadata(): Metadata {
  return buildMetadata({
    title: "Ouverture de porte Vincennes (94300) | 24h/24",
    description:
      "Porte claquée ou clés perdues à Vincennes ? Serrurier 24h/24, intervention 20–25 min, dès 89 €, prix annoncé avant intervention. Appelez maintenant.",
    path: PATH,
  });
}

export default function Page() {
  return (
    <OuverturePorteLocale
      ville="Vincennes"
      villeSlug="vincennes"
      path={PATH}
      delai="20 à 25 minutes"
      intro="Porte claquée ou clés perdues à Vincennes ? Nous intervenons dans le centre, le secteur Diderot et le quartier Saint-Louis, en 20 à 25 minutes en général. Dans les immeubles anciens, nous privilégions une ouverture propre, et le prix est toujours annoncé avant de commencer."
      situations={[
        "Porte d’appartement claquée dans un immeuble ancien, où les portes « travaillent » et accrochent.",
        "Clés perdues près de Château de Vincennes (métro 1) ou de la gare RER A de Vincennes.",
        "Porte fermée à clé avec cylindre renforcé : la méthode d’ouverture vous est expliquée avant de commencer.",
        "Clé cassée dans la serrure ou cylindre bloqué.",
        "Remplacement du cylindre après une perte de clés, très demandé en copropriété.",
      ]}
      conseils={[
        "En copropriété, certains règlements imposent l’aspect extérieur de la porte : nous en tenons compte en cas de remplacement.",
        "Si vous avez perdu vos clés avec votre adresse, faites changer le cylindre le jour même.",
        "Ne forcez pas une porte ancienne qui accroche : un réglage suffit souvent après l’ouverture.",
        "Demandez toujours le prix avant l’intervention et une facture détaillée.",
      ]}
      voisines={[
        { name: "Fontenay-sous-Bois", slug: "fontenay-sous-bois" },
        { name: "Saint-Mandé", slug: "saint-mande" },
        { name: "Nogent-sur-Marne", slug: "nogent-sur-marne" },
        { name: "Joinville-le-Pont", slug: "joinville-le-pont" },
        { name: "Charenton-le-Pont", slug: "charenton-le-pont" },
      ]}
      faq={[
        { q: "En combien de temps arrivez-vous à Vincennes ?", a: "En général 20 à 25 minutes. Le délai exact est annoncé au téléphone selon le quartier et la circulation." },
        { q: "Combien coûte une ouverture de porte claquée ?", a: "À partir de 89 € en journée pour une porte claquée. Le prix est confirmé sur place avant toute intervention, selon la porte et la serrure." },
        { q: "Intervenez-vous la nuit et le week-end ?", a: "Oui, 24h/24 et 7j/7, y compris les jours fériés." },
        { q: "Pouvez-vous ouvrir une porte blindée ?", a: "Oui. Selon le niveau de sécurité, la méthode et le prix diffèrent : nous vous les expliquons avant de commencer." },
      ]}
    />
  );
}
