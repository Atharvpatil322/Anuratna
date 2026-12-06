"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import { isActiveHref } from "./nav-utils";
import { LinkButton } from "@/components/ui/Button";
import { Motif } from "@/components/ui/Ornaments";

/**
 * Slide-in menu for screens below the xl breakpoint.
 * Built on the native modal <dialog>, which provides focus trapping,
 * Escape-to-close and an inert background without extra code.
 */
export default function MobileMenu({ items, cta, tagline }) {
  const dialogRef = useRef(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close after navigation (including browser back/forward).
  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  const openMenu = () => {
    dialogRef.current?.showModal();
    setOpen(true);
  };
  const closeMenu = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={openMenu}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="inline-flex size-11 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-chilli hover:text-chilli xl:hidden"
      >
        <Menu aria-hidden="true" className="size-5" strokeWidth={1.75} />
        <span className="sr-only">Open menu</span>
      </button>

      <dialog
        id="mobile-menu"
        ref={dialogRef}
        aria-label="Site menu"
        onClose={() => setOpen(false)}
        onClick={(e) => {
          // A click on the backdrop targets the dialog element itself.
          if (e.target === e.currentTarget) closeMenu();
        }}
        className="m-0 ml-auto h-dvh max-h-none w-full max-w-sm translate-x-full border-0 bg-cream p-0 text-ink shadow-2xl transition-[translate,display,overlay] transition-discrete duration-300 ease-out-soft open:translate-x-0 starting:open:translate-x-full"
      >
        <div className="paper flex min-h-full flex-col px-6 pt-5 pb-8">
          <div className="flex items-center justify-between">
            <Logo onClick={closeMenu} />
            <button
              type="button"
              onClick={closeMenu}
              className="inline-flex size-11 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-chilli hover:text-chilli"
            >
              <X aria-hidden="true" className="size-5" strokeWidth={1.75} />
              <span className="sr-only">Close menu</span>
            </button>
          </div>

          <nav aria-label="Main" className="mt-10">
            <ul className="divide-y divide-line/70 border-y border-line/70">
              {items.map((item) => {
                const active = isActiveHref(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={closeMenu}
                      aria-current={active ? "page" : undefined}
                      className="group flex items-center justify-between py-4 font-display text-2xl font-semibold transition-colors hover:text-chilli aria-[current=page]:text-chilli"
                    >
                      {item.label}
                      {/* Always rendered; shown via aria-current so server and client markup match
                          (statically rendered 404 pages are built without a pathname). */}
                      <Motif className="size-3.5 text-gold opacity-0 group-aria-[current=page]:opacity-100" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-auto pt-10">
            <LinkButton href={cta.href} onClick={closeMenu} size="lg" className="w-full">
              {cta.label}
            </LinkButton>
            <p className="mt-5 text-center font-display text-lg italic text-ink-soft">{tagline}</p>
          </div>
        </div>
      </dialog>
    </>
  );
}
