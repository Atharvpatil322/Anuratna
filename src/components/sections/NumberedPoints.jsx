import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import { cn } from "@/components/ui/cn";

/**
 * Heading on the left, a numbered list of points on the right. Used for
 * "Why Anuratna" (homepage) and the quality approach (Quality page).
 *
 * @param {{ id, eyebrow, title, intro, points: { title, body }[], cta?: { label, href }, className, revealDisabled }} props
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
  className = "bg-cream",
  revealDisabled = false,
}) {
  return (
    <section aria-labelledby={id} className={cn("py-20 sm:py-28", className)}>
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal disabled={revealDisabled} className="lg:col-span-5">
          <SectionHeading eyebrow={eyebrow} id={id} title={title} intro={intro} />
          {cta && (
            <TextLink href={cta.href} className="mt-8">
              {cta.label}
            </TextLink>
          )}
        </Reveal>

        <ol className="divide-y divide-line border-y border-line lg:col-span-6 lg:col-start-7">
          {points.map((point, i) => (
            <li key={point.title}>
              <Reveal disabled={revealDisabled} delay={i * 0.08} className="flex gap-6 py-8 sm:gap-10">
                <span aria-hidden="true" className="w-12 shrink-0 font-display text-4xl leading-none text-terracotta">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-2xl sm:text-3xl">{point.title}</h3>
                  <p className="mt-2 text-ink-soft">{point.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
