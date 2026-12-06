import { cn } from "./cn";

/**
 * Small spaced capitals label, e.g. "— PREMIUM INDIAN SPICES —".
 * `rules`: "both" | "left" | "none"
 */
export default function Eyebrow({ as: Tag = "p", rules = "left", tone = "dark", className, children }) {
  const rule = (
    <span
      aria-hidden="true"
      className={cn(
        "h-px w-8 shrink-0 max-[359px]:hidden sm:w-12",
        tone === "light" ? "bg-cream/50" : "bg-ink/35",
      )}
    />
  );
  return (
    <Tag
      className={cn(
        // Slightly tighter tracking on phones keeps long labels on one line.
        "flex items-center gap-3 text-xs font-medium tracking-[0.2em] uppercase sm:gap-4 sm:tracking-eyebrow",
        tone === "light" ? "text-cream/90" : "text-ink-soft",
        className,
      )}
    >
      {rules !== "none" && rule}
      <span>{children}</span>
      {rules === "both" && rule}
    </Tag>
  );
}
