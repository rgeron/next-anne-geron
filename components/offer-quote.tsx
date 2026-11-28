import { sendDevisRequest } from "@/app/actions/send-devis-request.action";
import { DevisForm } from "@/components/devis-form";
import { offers } from "@/lib/offers";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

const quotes = {
  formation: {
    href: offers.formations.href,
    backLabel: "Retour aux formations",
    title: "Devis pour une formation",
  },
  conference: {
    href: offers.conferences.href,
    backLabel: "Retour aux conférences et ateliers",
    title: "Devis pour une conférence ou un atelier",
  },
} as const;

export function OfferQuote({ type }: { type: keyof typeof quotes }) {
  const { href, backLabel, title } = quotes[type];

  return (
    <div className="site-shell grid items-start gap-5 py-8 text-site-ink sm:gap-8 sm:py-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12">
      <header>
        <Link
          href={href}
          className="site-focus inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-site-forest underline underline-offset-4"
        >
          <ArrowLeft size={16} aria-hidden="true" className="shrink-0" />
          {backLabel}
        </Link>
        <h1 className="mt-3 text-balance font-serif text-[clamp(2.1rem,5vw,3.75rem)] leading-[1.05] font-normal tracking-tight">
          {title}
        </h1>
        <p className="mt-4 max-w-[45ch] leading-relaxed text-site-muted sm:text-lg">
          Décrivez votre projet et laissez vos coordonnées pour que je puisse
          vous recontacter et préparer un devis adapté.
        </p>
      </header>
      <DevisForm type={type} onSubmit={sendDevisRequest} />
    </div>
  );
}
