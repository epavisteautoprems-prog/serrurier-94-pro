/** Photos réelles de chantiers fournies par l'artisan (métadonnées GPS retirées). */
export type Realisation = {
  src: string;
  alt: string;
  caption: string;
  service: "blindage-porte" | "changement-serrure";
  /** slug de ville (VILLES_94) quand le chantier est localisé */
  ville?: string;
};

export const REALISATIONS: readonly Realisation[] = [
  {
    src: "/realisations/pose-blindage-saint-maur-des-fosses.webp",
    alt: "Pose d'un blindage de porte en cours à Saint-Maur-des-Fossés",
    caption: "Blindage de porte en cours de pose · Saint-Maur-des-Fossés",
    service: "blindage-porte",
    ville: "saint-maur-des-fosses",
  },
  {
    src: "/realisations/porte-blindee-le-perreux-sur-marne.webp",
    alt: "Porte blindée marron foncé posée au Perreux-sur-Marne",
    caption: "Porte blindée · Le Perreux-sur-Marne",
    service: "blindage-porte",
    ville: "le-perreux-sur-marne",
  },
  {
    src: "/realisations/porte-blindee-blanche-joinville-le-pont.webp",
    alt: "Porte blindée blanche posée à Joinville-le-Pont",
    caption: "Porte blindée blanche · Joinville-le-Pont",
    service: "blindage-porte",
    ville: "joinville-le-pont",
  },
  {
    src: "/realisations/porte-blindee-aspect-bois-nogent-sur-marne.webp",
    alt: "Porte blindée aspect bois posée à Nogent-sur-Marne",
    caption: "Porte blindée aspect bois · Nogent-sur-Marne",
    service: "blindage-porte",
    ville: "nogent-sur-marne",
  },
  {
    src: "/realisations/changement-serrure-cylindre-creteil.webp",
    alt: "Nouvelle serrure et cylindre de sécurité posés à Créteil",
    caption: "Changement de serrure et cylindre · Créteil",
    service: "changement-serrure",
    ville: "creteil",
  },
  {
    src: "/realisations/porte-blindee-bleue-val-de-marne.webp",
    alt: "Porte blindée bleue laquée posée dans un appartement du Val-de-Marne",
    caption: "Porte blindée bleue laquée",
    service: "blindage-porte",
  },
  {
    src: "/realisations/porte-blindee-blanche-moderne.webp",
    alt: "Porte blindée blanche dans une entrée moderne",
    caption: "Porte blindée blanche · maison",
    service: "blindage-porte",
  },
  {
    src: "/realisations/porte-blindee-noire.webp",
    alt: "Porte blindée noire posée dans un appartement",
    caption: "Porte blindée noire",
    service: "blindage-porte",
  },
  {
    src: "/realisations/porte-blindee-bleu-mat.webp",
    alt: "Porte blindée bleu mat posée dans une entrée d'appartement",
    caption: "Porte blindée bleu mat",
    service: "blindage-porte",
  },
  {
    src: "/realisations/porte-blindee-marron.webp",
    alt: "Porte blindée marron posée dans un appartement ancien",
    caption: "Porte blindée marron · appartement ancien",
    service: "blindage-porte",
  },
  {
    src: "/realisations/porte-blindee-blanche-appartement.webp",
    alt: "Porte blindée blanche avec serrure multipoints dans un appartement",
    caption: "Porte blindée blanche · appartement",
    service: "blindage-porte",
  },
];

export function realisationsForVille(slug: string) {
  return REALISATIONS.filter((r) => r.ville === slug);
}
