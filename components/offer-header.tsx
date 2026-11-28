import { Button } from "@/components/ui/button";
import type { Offer } from "@/lib/offers";
import { cn } from "@/lib/utils";
import { ArrowDown, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export function OfferAction({
  href,
  children,
  secondary = false,
}: {
  href: string;
  children: ReactNode;
  secondary?: boolean;
}) {
  const onPage = href.startsWith("#");
  const ActionLink = onPage ? "a" : Link;
  const Arrow = onPage ? ArrowDown : ArrowRight;

  return (
    <Button
      asChild
      variant={secondary ? "outline" : "default"}
      className={cn(
        "site-focus min-h-11 rounded-full px-5 text-base font-semibold shadow-none focus-visible:ring-2 focus-visible:ring-site-forest",
        secondary
          ? "border-site-forest bg-transparent text-site-forest hover:bg-site-sage"
          : "bg-site-forest text-white hover:bg-site-forest-hover"
      )}
    >
      <ActionLink href={href}>
        {children}
        <Arrow aria-hidden="true" />
      </ActionLink>
    </Button>
  );
}

export function OfferHeader({
  offer,
  children,
}: {
  offer: Offer;
  children: ReactNode;
}) {
  return (
    <header className="border-b border-site-line bg-site-cream">
      <div className="site-shell grid items-center gap-8 py-8 text-site-ink sm:py-12 md:grid-cols-[1.4fr_1fr] lg:gap-16">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-site-forest sm:text-base">
            {offer.audience}
          </p>
          <h1 className="mt-2 text-balance font-serif text-[clamp(2.25rem,5.5vw,4.25rem)] leading-[1.04] font-normal tracking-tight">
            {offer.title}
          </h1>
          <p className="mt-3 max-w-[58ch] text-base leading-relaxed text-site-muted sm:mt-4 sm:text-lg">
            {offer.intro}
          </p>
          <div className="mt-5 flex flex-wrap gap-3 sm:mt-6">{children}</div>
        </div>

        <div className="relative hidden aspect-[2/1] overflow-hidden rounded-2xl rounded-tr-[3.5rem] bg-site-sage md:block">
          <Image
            src={offer.image}
            alt=""
            fill
            className="object-contain p-3 mix-blend-multiply"
            sizes="(max-width: 767px) 0px, (max-width: 1279px) 42vw, 500px"
          />
        </div>
      </div>
    </header>
  );
}
