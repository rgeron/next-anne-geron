import { OfferAction, OfferHeader } from "@/components/offer-header";
import { OfferThemes } from "@/components/offer-themes";
import { offers } from "@/lib/offers";
import type { Metadata } from "next";
import {
  Accessibility,
  DoorOpen,
  Heart,
  Link as LinkIcon,
  Scale,
  Shield,
  Smile,
  Stethoscope,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Conférences et ateliers | Anne Géron",
  description:
    "Conférences et ateliers sur mesure pour sensibiliser et engager",
};

const conferences = [
  {
    title: "Accepter la mort et le symbolisme des portes",
    description:
      "Exploration des rituels et symboles de la fin de vie à travers différentes approches culturelles.",
    icon: <DoorOpen className="h-5 w-5" />,
  },
  {
    title: "Bien vieillir toujours heureux",
    description:
      "Les clés d'un vieillissement épanoui : activité physique, stimulation cognitive et lien social.",
    icon: <Smile className="h-5 w-5" />,
  },
  {
    title: "Cycle des aidants",
    description:
      "Guide pratique pour les aidants : gestion du stress, organisation et ressources disponibles.",
    icon: <Users className="h-5 w-5" />,
  },
  {
    title: "Je décide et je protège les miens",
    description:
      "Les dispositifs juridiques pour protéger ses volontés et ses proches.",
    icon: <Shield className="h-5 w-5" />,
  },
  {
    title: "La perte d'autonomie",
    description:
      "Solutions pratiques pour maintenir la qualité de vie face à la perte d'autonomie.",
    icon: <Accessibility className="h-5 w-5" />,
  },
  {
    title: "Les bienfaits de l'amour",
    description:
      "L'importance des relations affectives et de l'intimité dans le grand âge.",
    icon: <Heart className="h-5 w-5" />,
  },
  {
    title: "Les dispositions juridiques de la fin de la vie",
    description:
      "Droits des patients, directives anticipées et rôle de la personne de confiance.",
    icon: <Scale className="h-5 w-5" />,
  },
  {
    title: "Les liens invisibles qui entravent",
    description:
      "Comprendre et dépasser les freins psychologiques liés au vieillissement.",
    icon: <LinkIcon className="h-5 w-5" />,
  },
  {
    title: "Prévenir et soulager les douleurs",
    description:
      "Méthodes médicales et alternatives pour gérer la douleur chez la personne âgée.",
    icon: <Stethoscope className="h-5 w-5" />,
  },
];

export default function ConferencesPage() {
  const offer = offers.conferences;

  return (
    <>
      <OfferHeader offer={offer}>
        <OfferAction href={offer.quoteHref}>Demander un devis</OfferAction>
        <OfferAction href="#themes" secondary>Voir les thèmes</OfferAction>
      </OfferHeader>
      <OfferThemes
        title="Exemples de conférences et d’ateliers"
        themes={conferences}
        quoteHref={offer.quoteHref}
      />
    </>
  );
}
