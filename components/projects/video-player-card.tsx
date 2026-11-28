"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Play } from "lucide-react";

type VideoPlayerCardProps = {
  videos: readonly { title: string; src: string }[];
};

export function VideoPlayerCard({ videos }: VideoPlayerCardProps) {
  return (
    <section
      id="podcasts"
      tabIndex={-1}
      aria-labelledby="podcasts-titre"
      className="min-w-0 scroll-mt-4 rounded-xl border border-site-line bg-white p-5 sm:p-6"
    >
      <h3 id="podcasts-titre" className="font-serif text-3xl font-normal tracking-tight">
        Podcasts
      </h3>
      <ul className="mt-4 space-y-3">
        {videos.map(({ title, src }) => (
          <li key={src}>
            <Dialog>
              <DialogTrigger asChild>
                <button
                  type="button"
                  className="site-focus flex min-h-14 w-full items-center gap-3 rounded-lg border border-site-line bg-site-cream px-3 py-2.5 text-left text-site-ink hover:border-site-forest hover:bg-site-sage sm:px-4"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-site-forest text-white">
                    <Play size={15} aria-hidden="true" />
                  </span>
                  <span className="font-semibold leading-snug">
                    <span className="sr-only">Lire le podcast : </span>
                    {title}
                  </span>
                </button>
              </DialogTrigger>
              <DialogContent className="w-[calc(100vw-2rem)] max-w-3xl">
                <DialogTitle className="pr-11 font-serif text-xl leading-snug font-normal text-site-ink sm:text-2xl">
                  {title}
                </DialogTitle>
                <DialogDescription className="sr-only">
                  Lecteur vidéo du podcast.
                </DialogDescription>
                <video
                  controls
                  playsInline
                  preload="metadata"
                  className="aspect-video max-h-[65dvh] w-full rounded-lg bg-black"
                >
                  <source src={src} type="video/mp4" />
                  Votre navigateur ne prend pas en charge le lecteur vidéo.
                </video>
              </DialogContent>
            </Dialog>
          </li>
        ))}
      </ul>
    </section>
  );
}
