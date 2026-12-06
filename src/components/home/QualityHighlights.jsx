import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import { quality } from "@/content/home";

export default function QualityHighlights() {
  return (
    <section aria-labelledby="quality-title" className="bg-cream py-20 sm:py-28">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <SectionHeading
            eyebrow={quality.eyebrow}
            id="quality-title"
          title={quality.title}
            intro={quality.intro}
          />
          <TextLink href={quality.cta.href} className="mt-8">
            {quality.cta.label}
          </TextLink>
        </Reveal>

        <ol className="divide-y divide-line border-y border-line lg:col-span-6 lg:col-start-7">
          {quality.points.map((point, i) => (
            <li key={point.title}>
              <Reveal delay={i * 0.08} className="flex gap-6 py-8 sm:gap-10">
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
