export const offers = {
  formations: {
    title: "Formations",
    href: "/formations",
    quoteHref: "/formations/devis",
    audience: "Pour les organisations",
    description:
      "Des formations sur mesure pour les équipes qui accompagnent le vieillissement.",
    intro:
      "J’adapte les formations aux besoins de vos équipes. Les thèmes couvrent notamment le grand âge, la retraite, le deuil et les pratiques funéraires.",
    image: "/images/formation.jpg",
  },
  conferences: {
    title: "Conférences et ateliers",
    href: "/conferences",
    quoteHref: "/conferences/devis",
    audience: "Pour les organisations",
    description:
      "Des interventions pour sensibiliser et échanger sur le bien-vieillir.",
    intro:
      "Des interventions sur mesure pour les institutions de prévoyance, les bailleurs et les mairies. Elles permettent d’animer des groupes de retraités, de créer du lien entre locataires ou d’informer les habitants.",
    image: "/images/conference.avif",
  },
  consultations: {
    title: "Consultations",
    href: "/consultations",
    audience: "Pour les particuliers et les aidants",
    description:
      "Un accompagnement pour comprendre une situation et éclairer les décisions en famille.",
    intro:
      "Je vous aide à faire le point sur le vieillissement d’un proche, à envisager des solutions adaptées et à prendre des décisions en famille.",
    image: "/images/consultation.png",
  },
} as const;

export type Offer = (typeof offers)[keyof typeof offers];
