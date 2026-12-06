"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Play, X } from "lucide-react";
import { Button } from "@/components/ui/Button";

/*
 * Click-to-play storytelling video.
 *
 * No video bytes are downloaded until the visitor chooses to play. The video
 * then opens in a native modal <dialog> (focus trap, Escape to close) and
 * stops when closed. Nothing autoplays on page load.
 *
 * Two triggers share the same player:
 *   <StoryVideoPoster> — a framed image with a play button (homepage story section)
 *   <StoryVideoButton> — a regular button (homepage hero)
 * `video` is the object returned by getStoryVideo(): { src, poster, captions }.
 */

function usePlayer({ video, title }) {
  const dialogRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);

  const openPlayer = () => {
    setFailed(false);
    setOpen(true);
    dialogRef.current?.showModal();
  };
  const closePlayer = () => dialogRef.current?.close();

  const dialog = (
    <dialog
      ref={dialogRef}
      aria-label={title}
      onClose={() => setOpen(false)}
      onClick={(e) => e.target === e.currentTarget && closePlayer()}
      className="m-auto w-[min(92vw,72rem)] max-w-none border-0 bg-transparent p-0 backdrop:bg-ink/85"
    >
      <div>
        <div className="mb-3 flex items-center justify-between gap-4">
          <p className="font-display text-xl text-cream italic">{title}</p>
          <button
            type="button"
            onClick={closePlayer}
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-cream text-ink transition-colors hover:bg-sand"
          >
            <X aria-hidden="true" className="size-5" strokeWidth={1.75} />
            <span className="sr-only">Close video</span>
          </button>
        </div>

        {/* The <video> exists only while the dialog is open, so closing stops playback. */}
        {open && !failed && (
          <video
            src={video.src}
            poster={video.poster ?? undefined}
            // Captions hosted on another domain (e.g. Cloudinary) only load in CORS mode.
            crossOrigin={video.captions ? "anonymous" : undefined}
            controls
            autoPlay
            playsInline
            preload="auto"
            onError={() => setFailed(true)}
            className="aspect-video w-full rounded-sm bg-black"
          >
            {video.captions && <track kind="captions" src={video.captions} srcLang="en" label="English" default />}
          </video>
        )}
        {open && failed && (
          <div role="alert" className="flex aspect-video w-full items-center justify-center rounded-sm bg-ink p-8 text-center text-cream">
            <p>
              Sorry — the video couldn’t be loaded right now.
              <br />
              Please try again later.
            </p>
          </div>
        )}
      </div>
    </dialog>
  );

  return { openPlayer, dialog };
}

/** Framed arch image with a play button over it. `image` is { src, alt }. */
export function StoryVideoPoster({ video, title, image, sizes }) {
  const { openPlayer, dialog } = usePlayer({ video, title });

  return (
    <>
      <button
        type="button"
        onClick={openPlayer}
        aria-haspopup="dialog"
        className="group relative block aspect-[4/5] w-full overflow-hidden rounded-t-full text-left sm:aspect-[5/4] lg:aspect-[4/5]"
      >
        <Image
          src={image.src}
          alt=""
          fill
          quality={80}
          sizes={sizes}
          className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.03]"
        />
        <span aria-hidden="true" className="absolute inset-0 bg-ink/20 transition-colors group-hover:bg-ink/10" />
        <span aria-hidden="true" className="absolute inset-3 rounded-t-full border border-gold-light/60" />
        <span className="absolute inset-0 flex flex-col items-center justify-center gap-4">
          <span className="flex size-20 items-center justify-center rounded-full bg-cream/95 text-chilli shadow-lg ring-1 ring-gold/40 transition-transform duration-300 ease-out-soft group-hover:scale-105">
            <Play aria-hidden="true" className="ml-1 size-8 fill-current" strokeWidth={1.25} />
          </span>
          <span className="rounded-full bg-ink/60 px-4 py-1.5 text-sm font-medium tracking-wide text-cream backdrop-blur-sm">
            Watch our story
          </span>
        </span>
        <span className="sr-only">Play video: {title}</span>
      </button>
      {dialog}
    </>
  );
}

/** A regular button that opens the story video. */
export function StoryVideoButton({ video, title, variant, size, className, children }) {
  const { openPlayer, dialog } = usePlayer({ video, title });

  return (
    <>
      <Button onClick={openPlayer} aria-haspopup="dialog" variant={variant} size={size} icon={Play} className={className}>
        {children}
      </Button>
      {dialog}
    </>
  );
}
