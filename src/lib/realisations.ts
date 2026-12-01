/** Photos réelles de chantiers fournies par l'artisan (métadonnées GPS retirées). */
export type Realisation = {
  src: string;
  alt: string;
  caption: string;
  service: "blindage-porte" | "changement-serrure" | "rideau-metallique" | "porte-cave-garage" | "porte-professionnelle" | "depannage-vitrier";
  /** photo en paysage (occupe 2 colonnes dans la galerie) */
  wide?: boolean;
  /** slug de ville (VILLES_94) quand le chantier est localisé */
  ville?: string;
};

export const REALISATIONS: readonly Realisation[] = [
  {
    src: "/realisations/porte-blindee-double-haussmannienne.webp",
    alt: "Double porte blindée à moulures dans une entrée haussmannienne",
    caption: "Double porte blindée à moulures · immeuble haussmannien",
    service: "blindage-porte",
  },
  {
    src: "/realisations/pose-rideau-metallique-chantier.webp",
    alt: "Artisan Serrurier 94 Pro en train de poser un rideau métallique sur une devanture",
    caption: "Pose d’un rideau métallique sur une devanture",
    service: "rideau-metallique",
    wide: true,
  },
  {
    src: "/realisations/porte-blindee-rouge-laquee.webp",
    alt: "Porte blindée rouge laquée posée dans un appartement",
    caption: "Porte blindée rouge laquée",
    service: "blindage-porte",
  },
  {
    src: "/realisations/porte-blindee-bleu-canard-multipoints.webp",
    alt: "Porte blindée bleu canard avec serrure multipoints",
    caption: "Porte blindée bleu canard · serrure multipoints",
    service: "blindage-porte",
  },
  {
    src: "/realisations/double-porte-metallique-entrepot.webp",
    alt: "Double porte métallique anthracite posée sur un entrepôt",
    caption: "Double porte métallique · entrepôt",
    service: "porte-professionnelle",
  },
  {
    src: "/realisations/porte-blindee-marron-brillante.webp",
    alt: "Porte blindée marron brillante posée dans une entrée",
    caption: "Porte blindée marron brillante",
    service: "blindage-porte",
  },
  {
    src: "/realisations/devanture-vitree-commerce-pose.webp",
    alt: "Devanture vitrée de commerce posée par Serrurier 94 Pro",
    caption: "Pose d’une devanture vitrée · commerce",
    service: "depannage-vitrier",
    wide: true,
  },
  {
    src: "/realisations/vitrine-boutique-remplacement-vitrage.webp",
    alt: "Grande vitrine de boutique après remplacement du vitrage",
    caption: "Remplacement de vitrine · boutique",
    service: "depannage-vitrier",
  },
  {
    src: "/realisations/vitrine-agence-remplacement-vitrage.webp",
    alt: "Vitrine d'agence après remplacement du vitrage",
    caption: "Remplacement de vitrine · agence",
    service: "depannage-vitrier",
  },
  {
    src: "/realisations/verriere-remplacement-vitrage.webp",
    alt: "Verrière en cours de remplacement des vitrages, échafaudage en place",
    caption: "Remplacement des vitrages d’une verrière",
    service: "depannage-vitrier",
  },
  {
    src: "/realisations/rideau-metallique-garage-immeuble.webp",
    alt: "Rideau métallique galvanisé posé sur l'entrée d'un garage d'immeuble",
    caption: "Rideau métallique · entrée de garage",
    service: "rideau-metallique",
  },
  {
    src: "/realisations/serrure-en-applique-portail.webp",
    alt: "Serrure en applique neuve posée sur un portail en fer",
    caption: "Serrure en applique sur portail",
    service: "changement-serrure",
    wide: true,
  },
  {
    src: "/realisations/porte-blindee-rouge-palier.webp",
    alt: "Porte blindée rouge sur un palier d'immeuble",
    caption: "Porte blindée rouge · palier",
    service: "blindage-porte",
  },
  {
    src: "/realisations/serrure-multipoints-porte-blindee.webp",
    alt: "Serrure multipoints et poignée dorée sur une porte blindée",
    caption: "Serrure multipoints · porte blindée",
    service: "changement-serrure",
  },
  {
    src: "/realisations/porte-blindee-aspect-bois-fonce.webp",
    alt: "Porte blindée aspect bois foncé dans une entrée",
    caption: "Porte blindée aspect bois foncé",
    service: "blindage-porte",
  },
  {
    src: "/realisations/double-porte-anti-panique-commerce.webp",
    alt: "Double porte métallique avec barre anti-panique dans un commerce",
    caption: "Double porte anti-panique · commerce",
    service: "porte-professionnelle",
  },
  {
    src: "/realisations/porte-de-cave-metallique-bleue.webp",
    alt: "Porte de cave métallique bleue posée dans un sous-sol",
    caption: "Porte de cave métallique",
    service: "porte-cave-garage",
  },
  {
    src: "/realisations/portail-coulissant-serrure-a-code.webp",
    alt: "Portail coulissant noir avec serrure à code",
    caption: "Portail coulissant · serrure à code",
    service: "changement-serrure",
    wide: true,
  },
  {
    src: "/realisations/porte-blindee-blanche-judas.webp",
    alt: "Porte blindée blanche avec judas",
    caption: "Porte blindée blanche avec judas",
    service: "blindage-porte",
  },
  {
    src: "/realisations/porte-metallique-immeuble-escalier.webp",
    alt: "Porte métallique anthracite posée dans une cage d'escalier",
    caption: "Porte métallique · cage d’escalier",
    service: "porte-professionnelle",
  },
  {
    src: "/realisations/porte-blindee-moulures-anthracite.webp",
    alt: "Porte blindée anthracite à moulures classiques",
    caption: "Porte blindée à moulures · anthracite",
    service: "blindage-porte",
  },
  {
    src: "/realisations/porte-de-garage-basculante.webp",
    alt: "Porte de garage basculante blanche",
    caption: "Porte de garage basculante",
    service: "porte-cave-garage",
    wide: true,
  },
  {
    src: "/realisations/porte-blindee-beige-appartement.webp",
    alt: "Porte blindée beige dans un appartement",
    caption: "Porte blindée beige · appartement",
    service: "blindage-porte",
  },
  {
    src: "/realisations/porte-metallique-local-ferme-porte.webp",
    alt: "Porte métallique avec ferme-porte dans un local",
    caption: "Porte métallique avec ferme-porte · local",
    service: "porte-professionnelle",
  },
  {
    src: "/realisations/porte-blindee-blanche-interphone.webp",
    alt: "Porte blindée blanche dans une entrée d'appartement",
    caption: "Porte blindée blanche · entrée",
    service: "blindage-porte",
  },
  {
    src: "/realisations/porte-de-cave-metallique-grise.webp",
    alt: "Porte de cave métallique grise dans un couloir de caves",
    caption: "Porte de cave métallique grise",
    service: "porte-cave-garage",
  },
  {
    src: "/realisations/porte-blindee-grise-moderne.webp",
    alt: "Porte blindée gris clair moderne",
    caption: "Porte blindée gris clair",
    service: "blindage-porte",
  },
  {
    src: "/realisations/double-porte-aluminium-vitree-commerce.webp",
    alt: "Double porte en aluminium vitrée posée sur un commerce",
    caption: "Double porte alu vitrée · commerce",
    service: "porte-professionnelle",
  },
  {
    src: "/realisations/porte-blindee-blanche-maison-bois.webp",
    alt: "Porte blindée blanche sur une maison en bardage bois",
    caption: "Porte blindée blanche · maison",
    service: "blindage-porte",
  },
  {
    src: "/realisations/porte-de-cave-blindee-gris-clair.webp",
    alt: "Porte de cave blindée gris clair dans un sous-sol",
    caption: "Porte de cave blindée",
    service: "porte-cave-garage",
  },
  {
    src: "/realisations/porte-blindee-grise-local-technique.webp",
    alt: "Porte blindée grise donnant sur un local technique",
    caption: "Porte blindée grise · local technique",
    service: "blindage-porte",
  },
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

export const REALISATION_CATEGORIES = [
  { key: "blindage-porte", label: "Portes blindées", href: "/blindage-porte" },
  { key: "changement-serrure", label: "Serrures et portails", href: "/changement-serrure" },
  { key: "rideau-metallique", label: "Rideaux métalliques", href: "/rideau-metallique" },
  { key: "depannage-vitrier", label: "Vitrines et vitrages", href: "/depannage-vitrier" },
  { key: "porte-professionnelle", label: "Portes de locaux, commerces et immeubles", href: "/contact" },
  { key: "porte-cave-garage", label: "Portes de cave et de garage", href: "/contact" },
] as const;
