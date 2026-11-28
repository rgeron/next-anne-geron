"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ArrowUpRight, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import Image from "next/image";
import { useId, useState } from "react";

export type PreviewPage = {
  src: string;
  title: string;
  summary: string;
};

export function PartnerPreview({
  title,
  action,
  pages,
  width,
  height,
}: {
  title: string;
  action: string;
  pages: readonly PreviewPage[];
  width: number;
  height: number;
}) {
  const [index, setIndex] = useState(0);
  const selectorId = useId();
  const page = pages[index];

  function move(step: number) {
    setIndex((current) => (current + step + pages.length) % pages.length);
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          type="button"
          className="site-focus min-h-11 rounded-full bg-site-forest px-4 text-sm font-semibold text-white shadow-none hover:bg-site-forest-hover focus-visible:ring-2 focus-visible:ring-site-forest"
        >
          <ZoomIn aria-hidden="true" />
          {action}
        </Button>
      </DialogTrigger>

      <DialogContent className="w-[calc(100vw-2rem)] max-w-3xl">
        <div className="pr-11">
          <DialogTitle className="font-serif text-xl leading-tight font-normal text-site-ink sm:text-2xl">
            {title}
          </DialogTitle>
          <DialogDescription className="sr-only">
            Aperçu du document page par page.
          </DialogDescription>
        </div>

        <div className="rounded-lg border border-site-line bg-site-cream p-2">
          <Image
            src={page.src}
            alt=""
            width={width}
            height={height}
            sizes="(max-width: 767px) calc(100vw - 5rem), 700px"
            className="mx-auto h-auto max-h-[50dvh] w-auto max-w-full rounded-sm object-contain"
          />
        </div>

        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            aria-label="Page précédente"
            className="site-focus grid size-11 shrink-0 place-items-center rounded-full border border-site-line text-site-forest hover:bg-site-sage"
            onClick={() => move(-1)}
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <p role="status" aria-atomic="true" className="text-center text-sm text-site-forest">
            <span className="block font-semibold">{page.title}</span>
            Page {index + 1} sur {pages.length}
          </p>
          <button
            type="button"
            aria-label="Page suivante"
            className="site-focus grid size-11 shrink-0 place-items-center rounded-full border border-site-line text-site-forest hover:bg-site-sage"
            onClick={() => move(1)}
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>

        <p className="text-sm leading-relaxed text-site-muted">{page.summary}</p>

        <div className="flex flex-wrap items-end justify-between gap-x-5 gap-y-2 border-t border-site-line pt-3">
          <div className="grid min-w-0 gap-1">
            <label htmlFor={selectorId} className="text-sm font-semibold text-site-ink">
              Aller à la page
            </label>
            <select
              id={selectorId}
              value={index}
              onChange={(event) => setIndex(Number(event.target.value))}
              className="site-focus min-h-11 max-w-full rounded-md border border-site-line bg-white px-2 text-sm text-site-ink"
            >
              {pages.map(({ src, title }, pageIndex) => (
                <option key={src} value={pageIndex}>
                  {pageIndex + 1}. {title}
                </option>
              ))}
            </select>
          </div>

          <a
            href={page.src}
            target="_blank"
            rel="noopener noreferrer"
            className="site-focus inline-flex min-h-11 items-center gap-1.5 rounded-sm text-sm font-semibold text-site-forest underline underline-offset-4"
          >
            Ouvrir l’image en grand
            <span className="sr-only"> (nouvel onglet)</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </DialogContent>
    </Dialog>
  );
}
