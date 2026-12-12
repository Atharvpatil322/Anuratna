import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/Button";
import { LeafSprig } from "@/components/ui/Ornaments";
import Reveal from "@/components/motion/Reveal";
import { cn } from "@/components/ui/cn";

/** Background and text colours per theme. `leaf` and `ink` are the dark bands. */
const themes = {
  cream: { bg: "bg-cream", dark: false },
  paper: { bg: "paper", dark: false },
  leaf: { bg: "bg-leaf text-cream", dark: true },
  ink: { bg: "bg-ink text-cream", dark: true },
};

/**
 * Heading on the left, a numbered list of points on the right. Used for
 * "Why Anuratna" (homepage, What We Do) and the quality approach (Quality page).
 *
 * @param {{ id, eyebrow, title, intro, points: { title, body }[], cta?: { label, href }, theme, className, revealDisabled }} props
 * `theme`: "cream" | "paper" | "leaf" | "ink".
 * `revealDisabled`: render without the scroll reveal, for a section that is
 * visible on first paint.
 */
export default function NumberedPoints({
  id = "points-title",
  eyebrow,
  title,
  intro,
  points,
  cta,
  theme = "cream",
  className,
  revealDisabled = false,
}) {
  const { bg, dark } = themes[theme] ?? themes.cream;

  return (
    <section aria-labelledby={id} className={cn("relative overflow-hidden py-20 sm:py-28", bg, className)}>
      {dark && (
        <LeafSprig className="pointer-events-none absolute -bottom-10 -left-8 h-72 -rotate-[150deg] text-gold-light/10 max-md:hidden" />
      )}
      <Container className="relative grid gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal disabled={revealDisabled} className="lg:col-span-5">
          <SectionHeading eyebrow={eyebrow} id={id} title={title} intro={intro} tone={dark ? "light" : "dark"} />
          {cta && (
            <TextLink href={cta.href} tone={dark ? "light" : "dark"} className="mt-8">
              {cta.label}
            </TextLink>
          )}
        </Reveal>

        <ol
          className={cn(
            "divide-y border-y lg:col-span-6 lg:col-start-7",
            dark ? "divide-cream/15 border-cream/15" : "divide-line border-line",
          )}
        >
          {points.map((point, i) => (
            <li key={point.title}>
              <Reveal disabled={revealDisabled} delay={i * 0.08} className="flex gap-6 py-8 sm:gap-10">
                <span
                  aria-hidden="true"
                  className={cn("w-12 shrink-0 font-display text-4xl leading-none", dark ? "text-gold-light" : "text-terracotta")}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className={cn("text-2xl sm:text-3xl", dark && "text-cream")}>{point.title}</h3>
                  <p className={cn("mt-2", dark ? "text-cream/80" : "text-ink-soft")}>{point.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
