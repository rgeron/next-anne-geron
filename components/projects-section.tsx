import { BookOpen, Headphones, Layers } from "lucide-react";
import { CahierCard } from "./projects/cahier-card";
import { CardGameCard } from "./projects/card-game-card";
import { VideoPlayerCard } from "./projects/video-player-card";

const publications = [
  {
    title: "Livre de mémoires",
    context: "Transmission familiale",
    description:
      "Un projet conçu pour un family office, permettant aux familles de transmettre et préserver l’histoire de la construction et de la vie de leur entreprise.",
    cover: "/images/realisations/livre-memoire.webp",
    pdfs: [
      { label: "Lire l’extrait", url: "/pdfs/livre-memoire.pdf" },
      { label: "Lire le guide", url: "/pdfs/guide.pdf" },
    ],
  },
  {
    title: "Le cahier pour vous dire…",
    context: "MGEN",
    description:
      "Un cahier pédagogique pour guider les adhérents souscrivant un contrat obsèques à transformer ce dernier projet en une réflexion personnelle et familiale au-delà des aspects financiers.",
    cover: "/images/realisations/cahier-mgen.webp",
    pdfs: [{ label: "Lire l’extrait", url: "/pdfs/cahier-mgen.pdf" }],
  },
  {
    title: "À l’usage des gens que j’aime",
    context: "Malakoff-Médéric",
    description:
      "Cahier dédié aux retraités pour accompagner des ateliers sur le bien vieillir, déployés dans 28 agences à travers la France.",
    cover: "/images/realisations/cahier-mort-malakoff-mederic.webp",
    pdfs: [{ label: "Lire l’extrait", url: "/pdfs/cahier-mort-malakoff-mederic.pdf" }],
  },
  {
    title: "Ma retraite, ma nouvelle vie",
    context: "Malakoff-Médéric",
    description:
      "Cahier dédié aux retraités pour accompagner des ateliers sur le bien vieillir, déployés dans 28 agences à travers la France.",
    cover: "/images/realisations/cahier-retraite-malakoff-mederic.webp",
    pdfs: [{ label: "Lire l’extrait", url: "/pdfs/cahier-retraite-malakoff-mederic.pdf" }],
  },
];

const podcasts = [
  {
    title: "Histoire et réglementation funéraire",
    src: "/podcasts/p2Histoire.mp4",
  },
  {
    title: "Les 3 transitions : assurance, épargne, projet obsèques",
    src: "/podcasts/p3Assurance.mp4",
  },
];

const gamePhotos = [
  {
    title: "Cartes de mise en situation",
    src: "/images/jeu/jeu1.webp",
    alt: "Cartes colorées étalées sur une table. Les cartes décrivent des situations de deuil et des démarches de proches.",
  },
  {
    title: "Vue d’ensemble du jeu",
    src: "/images/jeu/jeu2.webp",
    alt: "Le jeu de cartes déployé en éventail, avec plusieurs cartes d’atelier posées au premier plan.",
  },
];

const categories = [
  { href: "#publications", label: "Publications", icon: BookOpen },
  { href: "#podcasts", label: "Podcasts", icon: Headphones },
  { href: "#jeu-de-cartes", label: "Jeu de cartes", icon: Layers },
];

export function ProjectsSection() {
  return (
    <section
      id="projects-section"
      tabIndex={-1}
      aria-labelledby="realisations-titre"
      className="scroll-mt-4 border-y border-site-line bg-site-cream text-site-ink"
    >
      <div className="site-shell pt-9 pb-10 sm:pt-14 sm:pb-16">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
          <div>
            <h2 id="realisations-titre" className="font-serif text-4xl font-normal tracking-tight sm:text-5xl">
              Réalisations
            </h2>
            <p className="mt-3 max-w-[57ch] leading-relaxed text-site-muted sm:text-lg">
              Des supports pour transmettre une histoire familiale, préparer
              les transitions de vie et animer des ateliers.
            </p>
          </div>

          <nav aria-label="Dans les réalisations">
            <ul className="flex flex-wrap gap-2">
              {categories.map(({ href, label, icon: Icon }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="site-focus inline-flex min-h-11 items-center gap-2 rounded-full border border-site-line bg-white px-3.5 text-sm font-semibold text-site-forest hover:border-site-forest hover:bg-site-sage"
                  >
                    <Icon size={16} aria-hidden="true" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <section
          id="publications"
          tabIndex={-1}
          aria-labelledby="publications-titre"
          className="mt-8 scroll-mt-4 border-t border-site-line pt-7 sm:mt-10 sm:pt-9"
        >
          <h3 id="publications-titre" className="font-serif text-3xl font-normal tracking-tight">
            Cahiers et publications
          </h3>
          <ul className="mt-5 grid gap-4 md:grid-cols-2 lg:gap-5">
            {publications.map((publication) => (
              <li key={publication.cover} className="min-w-0">
                <CahierCard {...publication} />
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-8 grid gap-4 lg:mt-10 lg:grid-cols-2 lg:gap-5">
          <VideoPlayerCard videos={podcasts} />
          <CardGameCard photos={gamePhotos} />
        </div>
      </div>
    </section>
  );
}
