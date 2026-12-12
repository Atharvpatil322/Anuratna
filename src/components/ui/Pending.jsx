import { cn } from "./cn";
import { site } from "@/content/site";

/**
 * Marks business information that Anuratna has not supplied yet, so nothing
 * is invented. Search for `<Pending` to find every gap before launch.
 * Renders nothing when `site.showPlaceholders` is false.
 * `tone="light"` for dark backgrounds.
 */
export default function Pending({ children = "Details to be confirmed", tone = "dark", className }) {
  if (!site.showPlaceholders) return null;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-sm border border-dashed px-2 py-0.5 text-sm italic",
        tone === "light"
          ? "border-gold-light/50 bg-gold-light/10 text-gold-light"
          : "border-ochre-deep/50 bg-ochre/10 text-ochre-deep",
        className,
      )}
    >
      {children}
    </span>
  );
}
