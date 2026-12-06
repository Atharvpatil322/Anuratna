import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/motion/Reveal";
import { journey } from "@/content/home";

export default function ProductJourney() {
  return (
    <section aria-labelledby="journey-title" className="paper py-20 sm:py-28">
      <Container>
        <SectionHeading align="center" eyebrow={journey.eyebrow} id="journey-title"
          title={journey.title} />

        <ol className="relative mx-auto mt-16 grid max-w-md gap-10 lg:max-w-none lg:grid-cols-5 lg:gap-6">
          {/* Connecting line: vertical on small screens, horizontal from lg */}
          <span
            aria-hidden="true"
            className="absolute top-7 bottom-7 left-7 w-px border-l border-dashed border-gold lg:top-7 lg:right-[10%] lg:bottom-auto lg:left-[10%] lg:h-px lg:w-auto lg:border-t lg:border-l-0"
          />
          {journey.steps.map((step, i) => (
            <li key={step.title} className="relative">
              <Reveal delay={i * 0.08} className="flex gap-6 lg:flex-col lg:items-center lg:gap-5 lg:text-center">
                <span className="relative flex size-14 shrink-0 items-center justify-center rounded-full border border-gold bg-parchment font-display text-2xl text-chilli">
                  <span className="sr-only">Step </span>
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-2xl">{step.title}</h3>
                  <p className="mt-2 text-ink-soft lg:text-[0.95rem]">{step.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
