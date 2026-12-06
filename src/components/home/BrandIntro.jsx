import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/motion/Reveal";
import { LeafSprig, OrnamentDivider } from "@/components/ui/Ornaments";
import { intro } from "@/content/home";

export default function BrandIntro() {
  return (
    <section aria-labelledby="intro-title" className="relative overflow-hidden bg-cream py-20 sm:py-28">
      <LeafSprig className="pointer-events-none absolute -bottom-10 -left-4 h-64 -rotate-12 text-olive/15 max-md:hidden" />
      <Container>
        <Reveal className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Eyebrow>{intro.eyebrow}</Eyebrow>
            <h2 id="intro-title" className="mt-5 text-4xl sm:text-5xl lg:text-6xl">
              {intro.title}
            </h2>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-ink-soft lg:col-span-6 lg:col-start-7 lg:pt-12">
            {intro.body.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <OrnamentDivider className="justify-start pt-4" />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
