import { offers } from "@/lib/offers";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function OffersSection() {
  return (
    <section
      id="offres"
      tabIndex={-1}
      aria-labelledby="offres-titre"
      className="site-shell scroll-mt-4 py-10 text-site-ink sm:py-16"
    >
      <h2
        id="offres-titre"
        className="font-serif text-3xl font-normal tracking-tight sm:text-4xl"
      >
        Mes offres
      </h2>

      <ul className="mt-5 grid gap-4 md:grid-cols-3 lg:gap-6">
        {Object.values(offers).map(({ title, href, audience, description, image }) => (
          <li key={href} className="min-w-0">
            <Link
              href={href}
              className="site-focus group flex h-full flex-col overflow-hidden rounded-xl border border-site-line bg-white hover:border-site-forest"
            >
              <div className="grow p-5 lg:p-6">
                <p className="text-sm font-semibold text-site-forest">{audience}</p>
                <h3 className="mt-2 flex items-start justify-between gap-2 font-serif text-2xl leading-tight font-normal tracking-tight">
                  <span className="group-hover:underline group-hover:underline-offset-4">
                    {title}
                  </span>
                  <ArrowUpRight
                    size={20}
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-site-forest"
                  />
                </h3>
                <p className="mt-2 text-base leading-relaxed text-site-muted">
                  {description}
                </p>
              </div>
              <div className="relative aspect-[16/10] max-h-60 shrink-0">
                <Image
                  src={image}
                  alt=""
                  fill
                  className="object-contain px-4 pb-4"
                  sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1279px) 33vw, 380px"
                />
              </div>
            </Link>
          </li>
        ))}
      </ul>

      <Link
        href="/mandataire"
        className="site-focus mt-5 flex min-h-11 flex-wrap items-center justify-between gap-x-5 gap-y-1 rounded-lg bg-site-sage px-5 py-3 text-site-forest hover:bg-site-sage-hover sm:px-6"
      >
        <span className="font-semibold">Mandataire judiciaire à la protection des majeurs</span>
        <span className="inline-flex items-center gap-2 text-sm font-semibold">
          Comprendre mon rôle
          <ArrowUpRight size={16} aria-hidden="true" />
        </span>
      </Link>
    </section>
  );
}
