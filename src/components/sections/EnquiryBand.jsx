import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import { LinkButton } from "@/components/ui/Button";
import { LeafSprig, WaveEdge } from "@/components/ui/Ornaments";
import Reveal from "@/components/motion/Reveal";

/**
 * Chilli-red band with separate business (B2B) and home-kitchen (B2C)
 * enquiry paths. Used on the homepage and product pages.
 *
 * @param {{ eyebrow, title, paths: { audience, title, body, cta: { label, href } }[] }} props
 * @param {string} [props.waveFrom]  Background colour class of the section above, behind the wave.
 */
export default function EnquiryBand({ id = "enquiry-title", eyebrow, title, paths, waveFrom = "bg-cream" }) {
  return (
    <section aria-labelledby={id} className={`relative ${waveFrom}`}>
      <WaveEdge className="text-chilli" />
      <div className="relative overflow-hidden bg-chilli pt-10 pb-20 text-cream sm:pb-28">
        <LeafSprig className="pointer-events-none absolute -top-4 -left-8 h-72 -rotate-[24deg] text-gold-light/25 max-md:hidden" />
        <LeafSprig className="pointer-events-none absolute -right-8 -bottom-8 h-72 rotate-[156deg] text-gold-light/25 max-md:hidden" />

        <Container className="relative">
          <div className="text-center">
            <Eyebrow rules="both" tone="light" className="justify-center">
              {eyebrow}
            </Eyebrow>
            <h2 id={id} className="mt-5 text-4xl text-cream sm:text-5xl">
              {title}
            </h2>
          </div>

          <div className="mx-auto mt-14 grid max-w-5xl gap-12 md:grid-cols-2 md:gap-0 md:divide-x md:divide-cream/25">
            {paths.map((path, i) => (
              <Reveal key={path.title} delay={i * 0.1} className="text-center md:px-12">
                <p className="font-display text-xl text-gold-light italic">{path.audience}</p>
                <h3 className="mt-2 text-3xl text-cream">{path.title}</h3>
                <p className="mx-auto mt-4 max-w-sm text-cream/85">{path.body}</p>
                <LinkButton href={path.cta.href} variant={i === 0 ? "light" : "outlineLight"} className="mt-8">
                  {path.cta.label}
                </LinkButton>
              </Reveal>
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}
