import { ConsultationContactForm } from "@/components/consultations/consultation-contact-form";
import { OfferAction, OfferHeader } from "@/components/offer-header";
import { offers } from "@/lib/offers";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Consultations | Anne Géron",
  description:
    "Accompagnement gérontologique, médiation et facilitation de prise de décisions.",
};

export default function ConsultationsPage() {
  return (
    <>
      <OfferHeader offer={offers.consultations}>
        <OfferAction href="#rappel">Demander un rappel</OfferAction>
        <OfferAction href="#tarifs" secondary>Voir les tarifs</OfferAction>
      </OfferHeader>

      <div className="site-shell max-w-4xl space-y-10 py-9 text-site-ink sm:space-y-14 sm:py-14">
        <section id="tarifs" tabIndex={-1} aria-labelledby="tarifs-titre" className="scroll-mt-4">
          <h2 id="tarifs-titre" className="font-serif text-3xl font-normal tracking-tight sm:text-4xl">
            Tarifs
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <article className="rounded-xl border border-site-line bg-white p-5">
              <h3 className="font-semibold">Consultation individuelle</h3>
              <p className="mt-2 font-serif text-4xl tracking-tight">80 €</p>
              <p className="mt-3 text-site-muted">Durée : 1 heure</p>
            </article>
            <article className="rounded-xl border border-site-line bg-site-sage p-5">
              <h3 className="font-semibold">Pack aidant / aidé</h3>
              <p className="mt-2 font-serif text-4xl tracking-tight">250 €</p>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-site-muted">
                <li>1 consultation aidants familiaux — 45 min</li>
                <li>1 consultation aidés — 45 min</li>
                <li>1 consultation aidants + aidé — 45 min</li>
              </ul>
            </article>
          </div>
        </section>

        <section
          id="rappel"
          tabIndex={-1}
          aria-labelledby="rappel-titre"
          className="scroll-mt-4 rounded-2xl border border-site-line bg-site-cream p-4 sm:p-7"
        >
          <h2 id="rappel-titre" className="font-serif text-3xl font-normal tracking-tight">
            Demander un rappel
          </h2>
          <p className="mt-2 mb-5 max-w-prose leading-relaxed text-site-muted">
            Décrivez brièvement votre situation. Je vous recontacterai pour
            convenir d’un créneau.
          </p>
          <ConsultationContactForm />
        </section>

        <div className="space-y-8 border-t border-site-line pt-8 sm:space-y-10">
          <section className="space-y-5 text-site-muted text-[1.05rem] leading-relaxed">
            <h2 className="text-2xl font-semibold text-site-ink">
              Accompagner le Grand Âge avec Sérénité
            </h2>
            <p>
              Le vieillissement d&apos;un proche est un séisme qui bouscule les
              repères familiaux et soulève bien des questions. Face à l&apos;urgence
              ou à l&apos;incertitude, il est souvent difficile de concilier la
              volonté de l&apos;aîné, les contraintes matérielles et les émotions de
              la famille.
            </p>
            <p>
              Mon rôle est de vous aider à transformer ces doutes en un{" "}
              <strong className="font-semibold text-site-ink">
                projet de vie digne, sécurisé et partagé.
              </strong>
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4 text-site-ink">
              Une approche systémique pour une décision éclairée
            </h2>
            <p className="text-site-muted leading-relaxed mb-5">
              Une consultation est un espace de partage et d&apos;analyse de la
              situation pour bâtir un projet de vie adapté autour de la personne
              âgée.
            </p>
            <p className="text-sm uppercase tracking-widest text-site-muted mb-3">
              Explorer l&apos;arbre des décisions pour répondre aux enjeux
            </p>
            <ul className="space-y-4">
              <li className="flex gap-3 text-site-muted leading-relaxed">
                <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-[#c9b99a] mt-2" />
                <span>
                  <strong className="font-semibold text-site-ink">
                    Le maintien à domicile :
                  </strong>{" "}
                  Évaluer sa faisabilité, son coût et ses limites techniques.
                </span>
              </li>
              <li className="flex gap-3 text-site-muted leading-relaxed">
                <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-[#c9b99a] mt-2" />
                <span>
                  <strong className="font-semibold text-site-ink">
                    L&apos;entrée en institution :
                  </strong>{" "}
                  Déterminer le moment opportun pour une entrée acceptée et choisie.
                </span>
              </li>
              <li className="flex gap-3 text-site-muted leading-relaxed">
                <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-[#c9b99a] mt-2" />
                <span>
                  <strong className="font-semibold text-site-ink">
                    Le poids des promesses :
                  </strong>{" "}
                  Travailler sur la culpabilité, la loyauté et le consentement pour
                  passer du &laquo;&nbsp;dire&nbsp;&raquo; au &laquo;&nbsp;faire&nbsp;&raquo; dans l&apos;intérêt de l&apos;aîné.
                </span>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4 text-site-ink">
              Faire converger les volontés : La médiation familiale
            </h2>
            <p className="text-site-muted leading-relaxed mb-5">
              La complexité du grand âge nécessite souvent une décision collégiale.
              J&apos;accompagne chaque partie prenante (conjoint, enfants, proches)
              à exprimer son point de vue.
            </p>
            <ul className="space-y-4">
              <li className="flex gap-3 text-site-muted leading-relaxed">
                <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-[#c9b99a] mt-2" />
                <span>
                  <strong className="font-semibold text-site-ink">
                    Protéger l&apos;aîné :
                  </strong>{" "}
                  Garantir que sa volonté reste le curseur principal du projet, tout
                  en assurant sa sécurité juridique et physique.
                </span>
              </li>
              <li className="flex gap-3 text-site-muted leading-relaxed">
                <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-[#c9b99a] mt-2" />
                <span>
                  <strong className="font-semibold text-site-ink">
                    Adhérer au projet :
                  </strong>{" "}
                  Faire en sorte que la décision finale soit comprise et acceptée par
                  tous, pour restaurer l&apos;harmonie familiale.
                </span>
              </li>
            </ul>
          </section>

          <section className="rounded-2xl bg-site-forest px-5 py-6 sm:px-8 sm:py-8">
            <h2 className="text-xl font-semibold mb-2 text-white">
              Ce que la consultation vous apporte
            </h2>
            <p className="text-[#a8b8a9] text-sm italic mb-6">
              &laquo;&nbsp;Passer de l&apos;urgence subie à la décision choisie.&nbsp;&raquo;
            </p>
            <ul className="space-y-4">
              <li className="flex gap-3 text-[#c9d9ca] leading-relaxed">
                <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-[#c9b99a] mt-2" />
                <span>
                  <strong className="font-semibold text-white">
                    Une expertise médico-sociale et juridique :
                  </strong>{" "}
                  Identification des dispositifs d&apos;aide et des cadres légaux de
                  protection.
                </span>
              </li>
              <li className="flex gap-3 text-[#c9d9ca] leading-relaxed">
                <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-[#c9b99a] mt-2" />
                <span>
                  <strong className="font-semibold text-white">
                    Une vision globale :
                  </strong>{" "}
                  Une analyse qui intègre la santé, le budget, l&apos;habitat et le
                  lien social.
                </span>
              </li>
              <li className="flex gap-3 text-[#c9d9ca] leading-relaxed">
                <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-[#c9b99a] mt-2" />
                <span>
                  <strong className="font-semibold text-white">
                    Un soutien aux aidants :
                  </strong>{" "}
                  Des solutions concrètes de répit pour prévenir l&apos;épuisement
                  et vous permettre de redevenir simplement un fils, une fille ou un
                  conjoint.
                </span>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </>
  );
}
