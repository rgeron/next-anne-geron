"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ZoomIn } from "lucide-react";
import Image from "next/image";

type CardGameCardProps = {
  photos: readonly { src: string; alt: string; title: string }[];
};

export function CardGameCard({ photos }: CardGameCardProps) {
  return (
    <section
      id="jeu-de-cartes"
      tabIndex={-1}
      aria-labelledby="jeu-de-cartes-titre"
      className="min-w-0 scroll-mt-4 rounded-xl border border-site-line bg-white p-5 sm:p-6"
    >
      <h3 id="jeu-de-cartes-titre" className="font-serif text-3xl font-normal tracking-tight">
        Jeu de cartes
      </h3>
      <p className="mt-2 leading-relaxed text-site-muted">
        Un support d’atelier pour discuter de situations concrètes à partir
        des cartes.
      </p>

      <ul className="mt-4 grid gap-3 min-[380px]:grid-cols-2">
        {photos.map(({ src, alt, title }) => (
          <li key={src} className="min-w-0">
            <Dialog>
              <DialogTrigger asChild>
                <button
                  type="button"
                  aria-label={`Agrandir la photo : ${title}`}
                  className="site-focus flex h-full w-full flex-col overflow-hidden rounded-lg border border-site-line bg-site-cream text-left hover:border-site-forest hover:bg-site-sage"
                >
                  <span className="relative block aspect-[4/3] w-full bg-site-sage">
                    <Image
                      src={src}
                      alt=""
                      fill
                      sizes="(max-width: 379px) 86vw, (max-width: 1023px) 45vw, 275px"
                      className="object-cover"
                    />
                  </span>
                  <span className="flex min-h-11 w-full grow items-center justify-between gap-2 px-3 py-2 text-sm font-semibold leading-snug text-site-forest">
                    {title}
                    <ZoomIn size={17} aria-hidden="true" className="shrink-0" />
                  </span>
                </button>
              </DialogTrigger>
              <DialogContent className="w-[calc(100vw-2rem)] max-w-4xl">
                <DialogTitle className="pr-11 font-serif text-xl leading-snug font-normal text-site-ink sm:text-2xl">
                  {title}
                </DialogTitle>
                <DialogDescription className="sr-only">
                  Photo agrandie du jeu de cartes.
                </DialogDescription>
                <Image
                  src={src}
                  alt={alt}
                  width={1600}
                  height={1200}
                  sizes="(max-width: 900px) calc(100vw - 4rem), 850px"
                  className="h-auto max-h-[70dvh] w-full rounded-lg bg-site-cream object-contain"
                />
              </DialogContent>
            </Dialog>
          </li>
        ))}
      </ul>
    </section>
  );
}
