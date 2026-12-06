import { packFacts } from "@/content/products";
import { cn } from "@/components/ui/cn";

/** The three facts printed on every pack: ingredient, origin, net weight. */
export default function PackFacts({ product, className }) {
  const facts = [
    ["Ingredient", product.ingredient],
    ["Origin", packFacts.country],
    ["Net wt.", packFacts.netWeight],
  ];
  return (
    <dl className={cn("grid grid-cols-3 divide-x divide-line border-y border-line", className)}>
      {facts.map(([term, value]) => (
        <div key={term} className="px-3 py-4 first:pl-0 sm:px-5">
          <dt className="text-[0.7rem] font-medium tracking-[0.16em] text-ink-soft uppercase sm:tracking-eyebrow">{term}</dt>
          <dd className="mt-1 font-display text-lg leading-tight text-ink sm:text-xl">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
