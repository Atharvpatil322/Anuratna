import Image from "next/image";
import { Motif } from "@/components/ui/Ornaments";
import { cn } from "@/components/ui/cn";

/**
 * A product's stand-up pouch presented in an arched niche (a nod to the
 * jharokha window). The pouch is sized by height so it sits consistently in
 * the niche at every width.
 *
 * `sizes` describes the rendered width of the pouch itself (roughly 50–62% of
 * the arch's width), not the arch.
 */
export default function ProductArch({ product, sizes, preload = false, hoverZoom = false, className }) {
  return (
    <div className={cn("relative aspect-square overflow-hidden rounded-t-full sm:aspect-[4/5]", product.tint, className)}>
      <div aria-hidden="true" className="absolute inset-3 rounded-t-full border border-cream/70" />
      <Motif className="absolute top-[12%] left-1/2 size-5 -translate-x-1/2 text-gold" />
      <Image
        src={product.image.src}
        alt={product.image.alt}
        width={product.image.width}
        height={product.image.height}
        sizes={sizes ?? "(min-width: 1024px) 19vw, (min-width: 640px) 28vw, 45vw"}
        preload={preload}
        className={cn(
          "absolute bottom-[6%] left-1/2 h-[74%] w-auto max-w-none -translate-x-1/2 origin-bottom drop-shadow-[0_18px_16px_rgb(58_35_24/0.2)]",
          hoverZoom && "transition-transform duration-700 ease-out-soft group-hover:scale-[1.03]",
        )}
      />
    </div>
  );
}
