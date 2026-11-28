import { OfferAction } from "@/components/offer-header";
import type { ReactNode } from "react";

type Theme = {
  title: string;
  description: string;
  icon: ReactNode;
};

export function OfferThemes({
  title,
  themes,
  quoteHref,
}: {
  title: string;
  themes: readonly Theme[];
  quoteHref: string;
}) {
  return (
    <section
      id="themes"
      tabIndex={-1}
      aria-labelledby="themes-titre"
      className="site-shell scroll-mt-4 py-9 text-site-ink sm:py-14"
    >
      <h2 id="themes-titre" className="font-serif text-3xl font-normal tracking-tight sm:text-4xl">
        {title}
      </h2>
      <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {themes.map((theme) => (
          <li key={theme.title} className="rounded-xl border border-site-line bg-white p-5 sm:p-6">
            <div aria-hidden="true" className="mb-3 grid size-10 place-items-center rounded-full bg-site-sage text-site-forest">
              {theme.icon}
            </div>
            <h3 className="font-semibold text-site-ink">{theme.title}</h3>
            <p className="mt-1.5 leading-relaxed text-site-muted">{theme.description}</p>
          </li>
        ))}
      </ul>
      <div className="mt-6">
        <OfferAction href={quoteHref} secondary>Demander un devis</OfferAction>
      </div>
    </section>
  );
}
