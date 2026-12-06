"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isActiveHref } from "./nav-utils";

/** Desktop navigation links with an underline on the current section. */
export default function NavLinks({ items }) {
  const pathname = usePathname();

  return (
    <ul className="flex items-center gap-6 2xl:gap-8">
      {items.map((item) => {
        const active = isActiveHref(pathname, item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className="relative block py-2 text-[0.95rem] whitespace-nowrap text-ink transition-colors after:absolute after:inset-x-0 after:bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-chilli after:transition-transform after:duration-300 after:ease-out-soft hover:text-chilli hover:after:scale-x-100 aria-[current=page]:text-chilli aria-[current=page]:after:scale-x-100"
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
