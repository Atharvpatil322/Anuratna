import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { cn } from "@/components/ui/cn";

/** Horizontal Anuratna lockup (emblem + wordmark), linking home. */
export default function Logo({ className, onClick }) {
  return (
    <Link href="/" onClick={onClick} className={cn("inline-flex shrink-0 items-center", className)}>
      <Image
        src="/images/brand/anuratna-logo-horizontal.png"
        alt={`${site.name} home`}
        width={1691}
        height={385}
        loading="eager"
        sizes="(min-width: 1024px) 211px, 194px"
        className="h-10 w-auto sm:h-11 lg:h-12"
      />
    </Link>
  );
}
