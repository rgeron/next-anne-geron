import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const partners = [
  { file: "chaville.png", name: "Ville de Chaville" },
  { file: "generali.png", name: "Generali" },
  { file: "happyend.jpg", name: "Happy End" },
  { file: "harmonie.png", name: "Harmonie Mutuelle" },
  { file: "lilly.jpg", name: "Lilly" },
  { file: "maison.png", name: "Maison" },
  { file: "malakoff.jpeg", name: "Malakoff" },
  { file: "mercer.png", name: "Mercer" },
  { file: "mgen.jpg", name: "MGEN" },
  { file: "mma.jpg", name: "MMA" },
  { file: "mnt.png", name: "MNT" },
  { file: "ouihelp.png", name: "Ouihelp" },
  { file: "umr.png", name: "UMR" },
  { file: "1001vies.png", name: "1001 Vies" },
];

export function PartnersSection() {
  return (
    <section aria-labelledby="partenaires-titre" className="site-shell py-10 text-site-ink sm:py-16">
      <div className="flex flex-wrap items-baseline justify-between gap-x-5">
        <h2 id="partenaires-titre" className="font-serif text-3xl font-normal tracking-tight sm:text-4xl">
          Partenaires
        </h2>
        <Link
          href="/partenaires"
          className="site-focus inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-site-forest underline-offset-4 hover:underline"
        >
          Découvrir mes partenariats
          <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>

      <ul className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-site-line bg-site-line min-[400px]:grid-cols-3 sm:grid-cols-5 lg:grid-cols-7">
        {partners.map(({ file, name }) => (
          <li key={file} className="flex min-h-20 items-center justify-center bg-white p-3">
            <Image
              src={`/images/partnerslogo/${file}`}
              alt={name}
              width={160}
              height={70}
              className="h-auto max-h-11 w-auto max-w-full object-contain"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
