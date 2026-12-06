import Image from "next/image";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import { LinkButton } from "@/components/ui/Button";
import { LeafSprig, Motif } from "@/components/ui/Ornaments";
import Reveal from "@/components/motion/Reveal";
import { StoryVideoPoster } from "@/components/media/StoryVideo";
import { getStoryVideo } from "@/lib/story-video";
import { story } from "@/content/home";

const SIZES = "(min-width: 1024px) 45vw, 92vw";

/*
 * When a storytelling video is configured (NEXT_PUBLIC_STORY_VIDEO_URL), the
 * framed story image gets a play button that opens the video; otherwise it
 * stays a still image.
 */
export default function BrandStory() {
  const video = getStoryVideo();

  return (
    <section aria-labelledby="story-title" className="relative overflow-hidden bg-ink py-20 text-cream sm:py-28">
      <LeafSprig className="pointer-events-none absolute top-10 -right-6 h-80 rotate-[20deg] text-gold/20 max-md:hidden" />

      <Container className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-6">
          {video ? (
            <StoryVideoPoster video={video} title={story.video.title} image={story.image} sizes={SIZES} />
          ) : (
            <figure className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-full sm:aspect-[5/4] lg:aspect-[4/5]">
                <Image src={story.image.src} alt={story.image.alt} fill quality={80} sizes={SIZES} className="object-cover" />
                <div aria-hidden="true" className="absolute inset-3 rounded-t-full border border-gold-light/60" />
              </div>
            </figure>
          )}
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
          <Eyebrow tone="light">{story.eyebrow}</Eyebrow>
          <h2 id="story-title" className="mt-5 text-4xl text-cream sm:text-5xl lg:text-6xl">
            {story.title}
          </h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-cream/80">
            {story.body.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <p className="mt-8 flex items-center gap-4 font-display text-3xl text-gold-light italic">
            <Motif className="size-5 shrink-0 text-gold-light" />
            {story.quote}
          </p>
          <LinkButton href={story.cta.href} variant="light" size="lg" className="mt-10">
            {story.cta.label}
          </LinkButton>
        </Reveal>
      </Container>
    </section>
  );
}
