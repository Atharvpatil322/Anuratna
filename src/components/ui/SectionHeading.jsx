import { cn } from "./cn";
import Eyebrow from "./Eyebrow";

/**
 * Eyebrow + serif heading + optional intro. Pass `as` to keep the document
 * heading hierarchy correct (h1 on page heroes, h2 for sections).
 */
export default function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  as: Heading = "h2",
  align = "left",
  tone = "dark",
  size = "lg",
  className,
}) {
  const centered = align === "center";
  return (
    <div className={cn(centered && "mx-auto text-center", "max-w-3xl", className)}>
      {eyebrow && (
        <Eyebrow rules={centered ? "both" : "left"} tone={tone} className={cn("mb-5", centered && "justify-center")}>
          {eyebrow}
        </Eyebrow>
      )}
      <Heading
        id={id}
        className={cn(
          size === "xl" ? "text-5xl sm:text-6xl lg:text-7xl" : "text-4xl sm:text-5xl",
          tone === "light" && "text-cream",
        )}
      >
        {title}
      </Heading>
      {intro && (
        <p
          className={cn(
            "mt-5 text-lg leading-relaxed",
            centered && "mx-auto",
            "max-w-2xl",
            tone === "light" ? "text-cream/85" : "text-ink-soft",
          )}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
