export function AboutSection() {
  return (
    <section
      id="a-propos"
      tabIndex={-1}
      aria-labelledby="a-propos-titre"
      className="scroll-mt-4 border-y border-site-line bg-site-cream text-site-ink"
    >
      <div className="site-shell grid gap-6 py-10 sm:py-16 md:grid-cols-[1fr_1.5fr] md:gap-12 lg:gap-20">
        <div>
          <h2 id="a-propos-titre" className="font-serif text-3xl font-normal tracking-tight sm:text-4xl">
            À propos d’Anne Géron
          </h2>
          <blockquote className="mt-5 max-w-[34ch] border-l-2 border-site-forest pl-4 font-serif text-xl leading-snug text-site-forest italic">
            « Ma raison d’être est d’éduquer au bien-vieillir et d’inspirer la
            confiance dans le dernier tiers temps de la vie. »
          </blockquote>
        </div>

        <div className="max-w-prose space-y-4 text-base leading-relaxed text-site-muted">
          <p>
            Gérontologue et thérapeute spécialisée dans le vieillissement,
            j’accompagne les seniors et leurs familles depuis plus de 20 ans.
          </p>
          <p>
            J’ai introduit le métier de funeral planner en France, sensibilisant
            à l’importance de préparer ses funérailles avec ou sans contrat financier.
            Formatrice et conférencière, j’œuvre pour démystifier les enjeux du
            bien-vieillir et de la fin de vie, en proposant des outils
            pédagogiques et la création de supports pratiques.
          </p>
          <p>
            Je suis engagée dans la prévention de la santé et la prévoyance, je
            collabore avec des mutuelles, des caisses de retraite et des acteurs
            sociaux. En tant que mandataire judiciaire à la protection des
            majeurs (MJPM), j’élargis mon champ d’action pour accompagner les
            personnes vulnérables dans la gestion de leurs droits et de leur
            autonomie avec empathie et éthique.
          </p>
          <details className="border-t border-site-line">
            <summary className="site-focus min-h-11 cursor-pointer rounded-sm py-3 font-semibold text-site-forest">
              Mon approche du vieillissement et de la protection juridique
            </summary>
            <div className="space-y-4 pb-2">
              <p>
                Vieillir n’est pas un accident. C’est le seul moyen de vivre
                longtemps. Vieillir sans repères, c’est avancer de nuit sans
                carte. La gérontologie éclaire le chemin et la carte. Elle permet
                de comprendre que la santé, le logement, les aidants, la
                sécurité, la prévention et les ressources financières forment un
                tout. Chaque élément influence l’équilibre de l’ensemble.
              </p>
              <p>
                Lorsque cette lecture globale est donnée, les citoyens
                anticipent. Les aidants comprennent. Les tensions diminuent. Les
                dispositifs de protection adaptés et proportionnés sont mieux
                acceptés.
              </p>
              <p>
                Le mandataire judiciaire à la protection des majeurs (curateur
                et tuteur) n’intervient pas en rupture. Il intervient en
                continuité. Il apporte une réponse concrète, sécurisée et
                protectrice lorsque les fragilités dépassent les capacités
                d’autonomie.
              </p>
              <p>
                Associer gérontologie et mandataire, c’est éviter les crises
                plutôt que les subir. C’est rendre lisible l’action publique.
                C’est protéger sans déposséder. C’est accompagner sans
                infantiliser. C’est maintenir et promouvoir l’autonomie.
              </p>
              <p>
                Pour un territoire, ce choix est stratégique. Il renforce la
                confiance des citoyens, soutient les aidants et construit une
                politique du grand âge à la fois efficace et profondément
                humaine.
              </p>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
