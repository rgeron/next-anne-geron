"use client";

import { offers } from "@/lib/offers";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const destinations = [
  ...Object.values(offers).map(({ href, title }) => ({ href, label: title })),
  { href: "/mandataire", label: "Mandataire" },
  { href: "/#a-propos", label: "À propos" },
  { href: "/#projects-section", label: "Réalisations" },
];

const contactClass =
  "site-focus inline-flex min-h-11 items-center justify-center rounded-full bg-site-forest px-4 text-sm font-semibold text-white hover:bg-site-forest-hover";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!isOpen) return;

    function closeOnOutsidePress(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !headerRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("pointerdown", closeOnOutsidePress);
    return () => document.removeEventListener("pointerdown", closeOnOutsidePress);
  }, [isOpen]);

  function closeAndRestoreFocus() {
    if (isOpen) {
      setIsOpen(false);
      menuButton.current?.focus();
    }
  }

  return (
    <header
      ref={headerRef}
      className="relative border-b border-site-line bg-white text-site-ink"
      onKeyDown={(event) => {
        if (isOpen && event.key === "Escape") {
          event.preventDefault();
          closeAndRestoreFocus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
      }}
    >
      <div className="site-shell flex min-h-18 flex-wrap items-center gap-x-1.5 gap-y-3 py-3.5 lg:flex-nowrap lg:gap-x-5">
        <Link
          href="/"
          aria-label="Anne Géron, accueil"
          aria-current={pathname === "/" ? "page" : undefined}
          className="site-focus -ml-1 mr-auto inline-flex min-h-11 shrink-0 items-center rounded-md px-1"
          onNavigate={closeAndRestoreFocus}
        >
          <Image
            src="/images/logo.jpg"
            alt=""
            width={148}
            height={37}
            className="h-auto w-[108px] sm:w-[138px]"
            loading="eager"
          />
        </Link>

        <a
          href="#footer"
          className={cn(contactClass, "lg:hidden")}
          onClick={() => setIsOpen(false)}
        >
          Contact
        </a>

        <button
          ref={menuButton}
          type="button"
          aria-expanded={isOpen}
          aria-controls="navigation-principale"
          className="site-focus inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full border border-site-line px-2.5 text-sm font-semibold hover:bg-site-cream lg:hidden"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X size={17} aria-hidden="true" /> : <Menu size={17} aria-hidden="true" />}
          Menu
        </button>

        <nav
          id="navigation-principale"
          aria-label="Navigation principale"
          className={cn(
            "w-full border-t border-site-line py-2 lg:block lg:w-auto lg:border-0 lg:py-0",
            !isOpen && "hidden"
          )}
        >
          <ul className="flex flex-col gap-0.5 lg:flex-row lg:items-center lg:gap-1">
            {destinations.map(({ href, label }) => {
              const onPage = pathname === "/" && href.startsWith("/#");
              const NavigationLink = onPage ? "a" : Link;
              const current =
                pathname === href
                  ? "page"
                  : pathname.startsWith(`${href}/`)
                    ? "location"
                    : undefined;

              return (
                <li key={href}>
                  <NavigationLink
                    href={onPage ? href.slice(1) : href}
                    aria-current={current}
                    className={cn(
                      "site-focus flex min-h-11 items-center rounded-md px-3 text-sm font-medium hover:bg-site-cream",
                      current && "bg-site-sage font-semibold text-site-forest"
                    )}
                    onClick={onPage ? () => setIsOpen(false) : undefined}
                    onNavigate={onPage ? undefined : closeAndRestoreFocus}
                  >
                    {label}
                  </NavigationLink>
                </li>
              );
            })}
            <li className="ml-3 hidden lg:block">
              <a href="#footer" className={contactClass}>
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
