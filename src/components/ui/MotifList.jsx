import { Motif } from "./Ornaments";
import { cn } from "./cn";

/**
 * Bulleted list using the four-petal motif as the marker.
 * `items` may be strings or React elements (elements must carry a `key`).
 */
export default function MotifList({ items, className }) {
  return (
    <ul className={cn("space-y-3", className)}>
      {items.map((item) => (
        <li key={typeof item === "string" ? item : item.key} className="flex gap-3">
          <Motif className="mt-1.5 size-3.5 shrink-0 text-gold" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
