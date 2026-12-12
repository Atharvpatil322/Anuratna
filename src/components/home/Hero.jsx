import Image from "next/image";
import { BadgeCheck, Globe, Leaf, Play, Sprout } from "lucide-react";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import LotusIcon from "@/components/ui/LotusIcon";
import { LinkButton } from "@/components/ui/Button";
import { LeafSprig } from "@/components/ui/Ornaments";
import { StoryVideoButton } from "@/components/media/StoryVideo";
import { getStoryVideo } from "@/lib/story-video";
import { hero, story } from "@/content/home";

const icons = { leaf: Leaf, badge: BadgeCheck, lotus: LotusIcon, sprout: Sprout, globe: Globe };

function Highlights({ className }) {
  return (
    <ul className={className}>
      {hero.highlights.map(({ icon, label }) => {
        const Icon = icons[icon];
        return (
          <li key={label} className="flex items-center gap-3">
            <Icon aria-hidden="true" className="size-7 shrink-0 text-terracotta" strokeWidth={1.4} />
            <span className="max-w-[9rem] text-sm leading-snug text-ink">{label}</span>
          </li>
        );
      })}
    </ul>
  );
}

export default function Hero() {
  const [line1, line2] = hero.headline;
  const video = getStoryVideo();

  return (
    <section aria-labelledby="hero-title" className="paper relative isolate overflow-hidden">
      {/* Chilli-red wave, bottom-right, echoing the reference design */}
      <div aria-hidden="true" className="pointer-events-none absolute right-0 bottom-0 hidden w-[44%] lg:block">
        <svg viewBox="0 0 640 150" preserveAspectRatio="none" className="block h-28 w-full text-chilli xl:h-32">
          <path fill="currentColor" d="M0 150C70 104 150 70 260 62 400 52 500 34 640 0v150Z" />
        </svg>
        <LeafSprig className="absolute right-10 bottom-1 h-28 -rotate-[62deg] text-gold-light/45 xl:h-32" strokeWidth={1.4} />
      </div>

      <Container className="relative lg:flex lg:min-h-[min(46rem,calc(100svh-5rem))] lg:flex-col lg:justify-center">
        <div className="pt-12 pb-6 sm:pt-16 lg:max-w-[34rem] lg:py-20 xl:max-w-[38rem]">
          <Eyebrow rules="both" className="hero-rise [--d:0ms]">
            {hero.eyebrow}
          </Eyebrow>

          <h1 id="hero-title" className="hero-rise mt-6 text-display [--d:60ms]">
            {line1}{" "}
            <br />
            {line2}
            <span className="text-chilli">.</span>
          </h1>

          <p className="hero-rise mt-5 font-display text-2xl text-olive italic sm:text-3xl [--d:140ms]">
            {hero.tagline}
          </p>

          <p className="hero-rise mt-5 max-w-md text-lg leading-relaxed text-ink-soft [--d:200ms]">{hero.intro}</p>

          <div className="hero-rise mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4 [--d:260ms]">
            <LinkButton href={hero.primaryCta.href} size="lg">
              {hero.primaryCta.label}
            </LinkButton>
            {/* Plays the story video when one is configured; otherwise links to the About page. */}
            {video ? (
              <StoryVideoButton video={video} title={story.video.title} variant="secondary" size="lg" className="bg-parchment/80">
                {hero.secondaryCta.label}
              </StoryVideoButton>
            ) : (
              <LinkButton href={hero.secondaryCta.href} variant="secondary" size="lg" icon={Play} className="bg-parchment/80">
                {hero.secondaryCta.label}
              </LinkButton>
            )}
          </div>
        </div>

        <Highlights className="hero-rise hidden border-t border-line pt-7 pb-10 [--d:340ms] lg:flex lg:max-w-[38rem] lg:divide-x lg:divide-line lg:[&>li]:px-6 lg:[&>li:first-child]:pl-0" />
      </Container>

      {/* One photograph: stacked under the text on small screens, filling the
          right-hand side from lg up. Edges dissolve into the parchment (see .hero-media). */}
      <div className="hero-media pointer-events-none relative -mt-4 lg:absolute lg:inset-y-0 lg:right-0 lg:-z-10 lg:mt-0 lg:w-[58%] xl:w-[64%]">
        {/* From lg up the photo is drawn at 88% and anchored bottom-right, so more
            of the composition is visible; its new top edge fades out (see .hero-zoom). */}
        <div className="hero-zoom lg:h-full lg:origin-bottom-right lg:scale-[0.88]">
          <Image
            src={hero.image.src}
            alt={hero.image.alt}
            width={hero.image.width}
            height={hero.image.height}
            preload
            quality={85}
            sizes="(min-width: 1280px) 64vw, (min-width: 1024px) 58vw, 100vw"
            className="hero-image aspect-[4/3] w-full object-cover object-[60%_center] sm:aspect-[16/9] lg:aspect-auto lg:h-full lg:object-[62%_center]"
          />
        </div>
      </div>

      <Container className="lg:hidden">
        <Highlights className="grid grid-cols-1 gap-5 border-t border-line py-8 min-[480px]:grid-cols-3 min-[480px]:gap-4" />
      </Container>
    </section>
  );
}
