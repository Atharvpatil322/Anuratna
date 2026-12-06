import { cn } from "./cn";
import { site } from "@/content/site";

/**
 * Marks business information that Anuratna has not supplied yet, so nothing
 * is invented. Search for `<Pending` to find every gap before launch.
 * Renders nothing when `site.showPlaceholders` is false.
 */
export default function Pending({ children = "Details to be confirmed", className }) {
  if (!site.showPlaceholders) return null;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-sm border border-dashed border-ochre-deep/50 bg-ochre/10 px-2 py-0.5 text-sm italic text-ochre-deep",
        className,
      )}
    >
      {children}
    </span>
  );
}
