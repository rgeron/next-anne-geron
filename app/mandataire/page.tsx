import { OfferAction } from "@/components/offer-header";
import {
  ArrowUpRight,
  ChevronDown,
  FileText,
  HeartHandshake,
  Wallet,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Mandataire judiciaire à la protection des majeurs en Essonne | Anne Géron",
  description:
    "Anne Géron, mandataire judiciaire à la protection des majeurs en Essonne. Découvrez son rôle auprès des personnes protégées et comment la contacter.",
};

const protectionGuide = "https://www.service-public.gouv.fr/particuliers/vosdroits/F10424";

const responsibilities = [
  {
    title: "Vie personnelle",
    text: "Informer la personne des décisions qui la concernent, écouter ses souhaits et favoriser son autonomie.",
    icon: HeartHandshake,
  },
  {
    title: "Démarches administratives",
    text: "Aider la personne dans les démarches liées à ses droits et à sa situation, selon ce que prévoit la mesure.",
    icon: FileText,
  },
  {
    title: "Budget et patrimoine",
    text: "Assister la personne ou la représenter dans certains actes liés à ses biens, dans le cadre fixé par le juge.",
    icon: Wallet,
  },
];

const questions = [
  {
    question: "Qui désigne le mandataire judiciaire ?",
    answer:
      "Le juge désigne la personne chargée d’exercer la mesure. Si aucun membre de la famille ni aucun proche ne peut assumer la curatelle ou la tutelle, il désigne un mandataire judiciaire à la protection des majeurs.",
  },
  {
    question: "Quelle est la différence entre curatelle et tutelle ?",
    answer:
      "En curatelle, la personne est assistée pour certains actes. En tutelle, le tuteur la représente pour les actes prévus par la mesure. La personne protégée conserve la possibilité de prendre certaines décisions elle-même.",
  },
  {
    question: "À quoi sert un premier contact ?",
    answer:
      "Un premier échange permet de préciser votre demande et de comprendre mon rôle dans la situation. L’ouverture d’une mesure de protection judiciaire et la désignation du mandataire relèvent du juge.",
  },
];

export default function MandatairePage() {
  return (
    <>
      <header className="border-b border-site-line bg-site-cream text-site-ink">
        <div className="site-shell grid items-center gap-7 py-8 sm:py-12 md:grid-cols-[1.45fr_1fr] lg:gap-14 lg:py-14">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-site-forest sm:text-base">
              Anne Géron · Essonne
            </p>
            <h1 className="mt-3 max-w-[21ch] text-balance font-serif text-[clamp(2.25rem,5.2vw,4.35rem)] leading-[1.02] font-normal tracking-tight">
              Mandataire judiciaire{" "}
              <span className="block text-[0.74em] text-site-forest">
                à la protection des majeurs
              </span>
            </h1>
            <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-site-muted sm:text-lg">
              J’accompagne les personnes majeures qui bénéficient d’une mesure
              de protection, en tenant compte de leurs souhaits et du cadre
              fixé par le juge.
            </p>
            <div className="mt-5 flex flex-wrap gap-3 sm:mt-7">
              <OfferAction href="#footer">Me contacter</OfferAction>
              <OfferAction href="#role" secondary>
                Comprendre mon rôle
              </OfferAction>
            </div>
          </div>

          <div className="relative aspect-[5/3] overflow-hidden rounded-2xl rounded-tr-[3.5rem] bg-site-sage md:aspect-[6/5] lg:rounded-tr-[5rem]">
            <Image
              src="/images/photo1.jpg"
              alt="Portrait d’Anne Géron"
              fill
              preload
              quality={90}
              className="object-cover object-[50%_16%]"
              sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1279px) 42vw, 460px"
            />
          </div>
        </div>
      </header>

      <nav aria-label="Sur cette page" className="border-b border-site-line">
        <ul className="site-shell flex flex-wrap items-center gap-x-5 gap-y-1 py-1.5 text-sm font-semibold text-site-forest sm:gap-x-8">
          <li>
            <a href="#role" className="site-focus inline-flex min-h-11 items-center rounded-sm underline-offset-4 hover:underline">
              Le rôle du mandataire
            </a>
          </li>
          <li>
            <a href="#parcours" className="site-focus inline-flex min-h-11 items-center rounded-sm underline-offset-4 hover:underline">
              Mon parcours
            </a>
          </li>
          <li>
            <a href="#questions" className="site-focus inline-flex min-h-11 items-center rounded-sm underline-offset-4 hover:underline">
              Questions fréquentes
            </a>
          </li>
        </ul>
      </nav>

      <section
        id="role"
        tabIndex={-1}
        aria-labelledby="role-titre"
        className="site-shell scroll-mt-4 py-10 text-site-ink sm:py-14"
      >
        <h2 id="role-titre" className="font-serif text-3xl font-normal tracking-tight sm:text-4xl">
          Ce que fait un mandataire judiciaire
        </h2>
        <p className="mt-3 max-w-[70ch] leading-relaxed text-site-muted sm:text-lg">
          Le mandataire assiste ou représente la personne pour certains actes.
          La mesure peut concerner la personne, ses biens ou les deux.
        </p>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {responsibilities.map(({ title, text, icon: Icon }) => (
            <li key={title} className="rounded-xl border border-site-line bg-white p-5 sm:p-6">
              <div className="mb-4 grid size-10 place-items-center rounded-full bg-site-sage text-site-forest">
                <Icon size={20} aria-hidden="true" />
              </div>
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="mt-2 leading-relaxed text-site-muted">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section
        id="parcours"
        tabIndex={-1}
        aria-labelledby="parcours-titre"
        className="scroll-mt-4 border-y border-site-line bg-site-sage text-site-ink"
      >
        <div className="site-shell grid gap-6 py-10 sm:py-14 md:grid-cols-[1.25fr_1fr] lg:gap-16">
          <div>
            <h2 id="parcours-titre" className="font-serif text-3xl font-normal tracking-tight sm:text-4xl">
              Mon parcours
            </h2>
            <p className="mt-4 max-w-[60ch] leading-relaxed text-site-muted sm:text-lg">
              En tant que gérontologue, j’accompagne les personnes âgées et
              leurs familles depuis plus de 20 ans. Cette expérience guide ma
              manière d’exercer le mandat, avec une attention aux souhaits et
              aux habitudes de vie de la personne.
            </p>
            <blockquote className="mt-6 border-l-2 border-site-forest pl-4 font-serif text-xl text-site-forest italic">
              « La vulnérabilité est au cœur de notre humanité. »
            </blockquote>
          </div>

          <dl className="divide-y divide-site-line self-start rounded-xl border border-site-line bg-white px-5 sm:px-6">
            <div className="py-4">
              <dt className="text-sm font-semibold text-site-forest">Qualification</dt>
              <dd className="mt-1 leading-relaxed">
                Certificat national de compétence (CNC) de mandataire judiciaire
                à la protection des majeurs.
              </dd>
            </div>
            <div className="py-4">
              <dt className="text-sm font-semibold text-site-forest">Périmètre d’exercice</dt>
              <dd className="mt-1 leading-relaxed">
                Agréée pour exercer à titre libéral dans l’Essonne.
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section
        id="questions"
        tabIndex={-1}
        aria-labelledby="questions-titre"
        className="site-shell max-w-4xl scroll-mt-4 py-10 text-site-ink sm:py-14"
      >
        <h2 id="questions-titre" className="font-serif text-3xl font-normal tracking-tight sm:text-4xl">
          Questions fréquentes
        </h2>

        <div className="mt-5 divide-y divide-site-line border-y border-site-line">
          {questions.map(({ question, answer }) => (
            <details key={question} className="group">
              <summary className="site-focus flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 rounded-sm py-3.5 font-semibold text-site-forest [&::-webkit-details-marker]:hidden">
                {question}
                <ChevronDown size={18} aria-hidden="true" className="shrink-0 group-open:rotate-180" />
              </summary>
              <p className="max-w-prose pr-6 pb-4 leading-relaxed text-site-muted">
                {answer}
              </p>
            </details>
          ))}
        </div>

        <a
          href={protectionGuide}
          className="site-focus mt-3 inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-site-forest underline underline-offset-4"
        >
          Comparer les mesures de protection sur Service Public
          <ArrowUpRight size={16} aria-hidden="true" className="shrink-0" />
        </a>
      </section>

      <section aria-labelledby="echange-titre" className="site-shell max-w-4xl">
        <div className="rounded-2xl border border-site-line bg-site-cream p-5 text-site-ink sm:p-8">
          <h2 id="echange-titre" className="font-serif text-3xl font-normal tracking-tight">
            Échanger sur une situation
          </h2>
          <p className="mt-3 mb-5 max-w-prose leading-relaxed text-site-muted">
            Quelques lignes suffisent pour un premier contact. Indiquez votre
            lien avec la personne, l’objet de votre demande et, si vous le
            savez, la mesure déjà en place.
          </p>
          <OfferAction href="#footer">Me contacter</OfferAction>
        </div>
      </section>
    </>
  );
}
