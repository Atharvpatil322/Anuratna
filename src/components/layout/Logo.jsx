import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { cn } from "@/components/ui/cn";

/**
 * Horizontal Anuratna lockup, linking home: the emblem beside the ANURATNA
 * wordmark, with "GLOBAL EXPORTS AND IMPORTS" beneath the wordmark.
 *
 * The image is composed from the brand's own logo files (the wordmark from
 * anuratna-logo-horizontal.png, the tagline from the stacked
 * anuratna-logo.png), so the lettering matches the logo exactly. The emblem
 * is drawn slightly smaller than in the plain horizontal logo so the tagline
 * stays legible at header size.
 */
export default function Logo({ className, onClick }) {
  return (
    <Link href="/" onClick={onClick} className={cn("inline-flex shrink-0 items-center", className)}>
      <Image
        src="/images/brand/anuratna-logo-horizontal-tagline.png"
        alt={`${site.fullName} home`}
        width={1560}
        height={280}
        loading="eager"
        sizes="(min-width: 1024px) 312px, (min-width: 640px) 268px, 223px"
        className="h-10 w-auto sm:h-12 lg:h-14"
      />
    </Link>
  );
}
