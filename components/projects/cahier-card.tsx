import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

type CahierCardProps = {
  title: string;
  context: string;
  description: string;
  cover: string;
  pdfs: readonly { label: string; url: string }[];
};

export function CahierCard({
  title,
  context,
  description,
  cover,
  pdfs,
}: CahierCardProps) {
  return (
    <article className="grid h-full overflow-hidden rounded-xl border border-site-line bg-white lg:grid-cols-[10rem_minmax(0,1fr)]">
      <div className="grid place-items-center border-b border-site-line bg-site-sage p-4 lg:border-r lg:border-b-0">
        <Image
          src={cover}
          alt=""
          width={509}
          height={720}
          sizes="128px"
          className="h-auto w-32 max-w-full rounded-sm border border-site-line bg-white shadow-xs"
        />
      </div>

      <div className="flex min-w-0 flex-col p-5 lg:p-6">
        <p className="text-sm font-semibold text-site-forest">{context}</p>
        <h4 className="mt-1.5 font-serif text-[1.6rem] leading-tight font-normal tracking-tight">
          {title}
        </h4>
        <p className="mt-2 grow leading-relaxed text-site-muted">{description}</p>

        <ul className="mt-4 flex flex-wrap gap-2 border-t border-site-line pt-3">
          {pdfs.map(({ label, url }) => (
            <li key={url}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="site-focus inline-flex min-h-11 items-center gap-1.5 rounded-md border border-site-line px-2.5 text-sm font-semibold text-site-forest hover:border-site-forest hover:bg-site-sage"
              >
                {label}
                <span className="sr-only"> — {title} (PDF, nouvel onglet)</span>
                <span aria-hidden="true" className="text-xs font-medium text-site-muted">PDF</span>
                <ArrowUpRight aria-hidden="true" size={15} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
