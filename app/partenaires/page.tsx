import { OfferAction } from "@/components/offer-header";
import { PartnerPreview, type PreviewPage } from "@/components/partners/partner-preview";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Partenaires et collaborations | Anne Géron",
  description:
    "Découvrez la brochure Blaise et Marie et le parcours sur le bien-vieillir présenté avec Santé Partners.",
};

const brochure = [
  {
    src: "/images/BM/page1.png",
    title: "L’équipe et le projet",
    summary:
      "Une présentation de l’équipe et de sa démarche autour du bien-vieillir et de la fin de vie.",
  },
  {
    src: "/images/BM/page2.png",
    title: "Nos convictions et propositions",
    summary:
      "Des pistes pour sensibiliser, former et créer des supports pédagogiques sur le bien-vieillir et la fin de vie.",
  },
] satisfies readonly PreviewPage[];

const parcours = [
  {
    src: "/images/SP/SP1.png",
    title: "Bien vieillir : tout un parcours",
    summary: "Couverture du parcours sur le vieillissement.",
  },
  {
    src: "/images/SP/SP2.png",
    title: "Corps et physiologie",
    summary:
      "Écouter les changements du corps et adapter à son rythme ses habitudes de vie.",
  },
  {
    src: "/images/SP/SP3.png",
    title: "Psychologie",
    summary:
      "Aborder les changements liés à l’âge et entretenir les liens avec les autres.",
  },
  {
    src: "/images/SP/SP4.png",
    title: "Environnement social",
    summary:
      "Prendre en compte l’accès aux services, la vie sociale et l’aménagement du travail.",
  },
  {
    src: "/images/SP/SP5.png",
    title: "Départ à la retraite",
    summary:
      "Préparer la transition, trouver de nouveaux repères et rester actif.",
  },
  {
    src: "/images/SP/SP6.png",
    title: "Parlons-en",
    summary: "Invitation à échanger avec Anne Géron sur le parcours.",
  },
] satisfies readonly PreviewPage[];

type Collaboration = {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  preview: {
    title: string;
    action: string;
    pages: readonly PreviewPage[];
    width: number;
    height: number;
  };
  pdf?: string;
};

const collaborations: readonly Collaboration[] = [
  {
    id: "blaise-et-marie",
    name: "Blaise et Marie",
    subtitle: "Bien vieillir et accompagner la fin de vie",
    description:
      "La brochure présente l’équipe et ses propositions de formation, de sensibilisation et de création de supports pédagogiques.",
    preview: {
      title: "Brochure Blaise et Marie",
      action: "Feuilleter la brochure",
      pages: brochure,
      width: 2478,
      height: 1686,
    },
    pdf: "/pdfs/blaise-marie.pdf",
  },
  {
    id: "sante-partners",
    name: "Santé Partners",
    subtitle: "Bien vieillir : tout un parcours",
    description:
      "Le parcours aborde quatre thèmes autour du vieillissement : le corps, la psychologie, l’environnement social et le départ à la retraite.",
    preview: {
      title: "Parcours Santé Partners",
      action: "Feuilleter le parcours",
      pages: parcours,
      width: 1460,
      height: 1828,
    },
  },
];

export default function PartenairesPage() {
  return (
    <>
      <header className="border-b border-site-line bg-site-cream text-site-ink">
        <div className="site-shell py-9 sm:py-14">
          <h1 className="text-balance font-serif text-[clamp(2.5rem,6vw,4.25rem)] leading-[1.04] font-normal tracking-tight">
            Partenaires et collaborations
          </h1>
          <p className="mt-4 max-w-[57ch] text-base leading-relaxed text-site-muted sm:text-lg">
            Deux collaborations autour du bien-vieillir, avec leurs supports
            à feuilleter et à consulter.
          </p>
          <nav aria-label="Collaborations" className="mt-5 sm:mt-6">
            <ul className="flex flex-wrap gap-2">
              {collaborations.map(({ id, name }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="site-focus inline-flex min-h-11 items-center gap-2 rounded-full border border-site-line bg-white px-4 text-sm font-semibold text-site-forest hover:border-site-forest hover:bg-site-sage"
                  >
                    {name}
                    <ArrowDown size={16} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <div className="site-shell grid items-stretch gap-5 py-8 text-site-ink md:grid-cols-2 lg:gap-7 lg:py-12">
        {collaborations.map(({ id, name, subtitle, description, preview, pdf }) => (
          <section
            key={id}
            id={id}
            tabIndex={-1}
            aria-labelledby={`${id}-titre`}
            className="flex min-w-0 scroll-mt-4 flex-col overflow-hidden rounded-2xl border border-site-line bg-white"
          >
            <div className="flex grow flex-col p-5 sm:p-7">
              <h2
                id={`${id}-titre`}
                className="font-serif text-3xl font-normal tracking-tight"
              >
                {name}
              </h2>
              <p className="mt-2 font-semibold text-site-forest">{subtitle}</p>
              <p className="mt-2 max-w-prose leading-relaxed text-site-muted">
                {description}
              </p>
              <div className="mt-auto flex flex-wrap gap-2 pt-4">
                <PartnerPreview {...preview} />
                {pdf && (
                  <a
                    href={pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="site-focus inline-flex min-h-11 items-center gap-1.5 rounded-full border border-site-line px-4 text-sm font-semibold text-site-forest hover:border-site-forest hover:bg-site-sage"
                  >
                    Lire le PDF complet
                    <span className="sr-only"> (nouvel onglet)</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
            <div className="relative aspect-[5/2] border-t border-site-line bg-site-sage">
              <Image
                src={preview.pages[0].src}
                alt=""
                fill
                sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1279px) 46vw, 600px"
                className="object-contain p-3 sm:p-4"
              />
            </div>
          </section>
        ))}
      </div>

      <section aria-labelledby="collaboration-titre" className="site-shell">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 rounded-2xl border border-site-line bg-site-sage p-5 text-site-ink sm:p-7">
          <div>
            <h2 id="collaboration-titre" className="font-serif text-2xl font-normal tracking-tight sm:text-3xl">
              Un projet de collaboration ?
            </h2>
            <p className="mt-1.5 max-w-prose leading-relaxed text-site-muted">
              Présentez-moi votre idée pour que nous puissions en discuter.
            </p>
          </div>
          <OfferAction href="#footer">Me contacter</OfferAction>
        </div>
      </section>
    </>
  );
}
