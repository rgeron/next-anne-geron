import { ArrowDown, ArrowUpRight } from "lucide-react";
import Image from "next/image";

export function Hero() {
  return (
    <section className="border-b border-site-line bg-site-cream text-site-ink">
      <div className="site-shell grid items-center gap-6 py-8 sm:gap-10 sm:py-12 md:grid-cols-[1.15fr_1fr] lg:gap-16 lg:py-16">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-site-forest sm:text-base">
            Anne Géron, gérontologue
          </p>

          <h1 className="mt-3 max-w-[13ch] text-balance font-serif text-[clamp(2.4rem,6.3vw,5.35rem)] leading-[0.99] font-normal tracking-[-0.055em]">
            Accompagner le <em className="text-site-forest">bien-vieillir</em>
          </h1>

          <p className="mt-4 max-w-[43ch] text-base leading-relaxed text-site-muted sm:mt-6 sm:text-lg">
            J’accompagne les personnes âgées, leurs proches et les organisations
            dans les décisions et les transitions liées au vieillissement.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 sm:mt-7">
            <a
              href="#offres"
              className="site-focus inline-flex min-h-11 items-center gap-2 rounded-full bg-site-forest px-5 text-sm font-semibold text-white hover:bg-site-forest-hover"
            >
              Découvrir les offres
              <ArrowDown size={16} aria-hidden="true" />
            </a>
            <a
              href="#footer"
              className="site-focus inline-flex min-h-11 items-center gap-1.5 rounded-sm text-sm font-semibold text-site-forest underline-offset-4 hover:underline"
            >
              Me contacter
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="relative aspect-[5/3] w-full overflow-hidden rounded-2xl rounded-tr-[3.5rem] bg-site-sage md:aspect-[9/8] md:rounded-tr-[5rem] lg:aspect-[6/5]">
          <Image
            src="/images/photo1.jpg"
            alt="Portrait d’Anne Géron"
            fill
            preload
            quality={90}
            className="object-cover object-[50%_14%]"
            sizes="(max-width: 639px) calc(100vw - 32px), (max-width: 767px) calc(100vw - 48px), (max-width: 1279px) 45vw, 528px"
          />
        </div>
      </div>
    </section>
  );
}
