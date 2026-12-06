import { optimiseVideoUrl, posterFromVideo } from "./cloudinary";

/**
 * Storytelling video configuration from environment variables.
 * Returns null when no video is configured, so the page falls back to the
 * static image and no video code is shipped.
 *
 * NEXT_PUBLIC_STORY_VIDEO_URL      Cloudinary (or any HTTPS .mp4/.webm) URL — required
 * NEXT_PUBLIC_STORY_VIDEO_POSTER   Poster image URL — optional (derived for Cloudinary)
 * NEXT_PUBLIC_STORY_VIDEO_CAPTIONS WebVTT captions URL — optional but recommended
 */
export function getStoryVideo() {
  const raw = process.env.NEXT_PUBLIC_STORY_VIDEO_URL?.trim();
  if (!raw || !raw.startsWith("https://")) return null;

  const poster = process.env.NEXT_PUBLIC_STORY_VIDEO_POSTER?.trim() || posterFromVideo(raw);
  const captions = process.env.NEXT_PUBLIC_STORY_VIDEO_CAPTIONS?.trim() || null;

  return {
    src: optimiseVideoUrl(raw),
    poster: poster?.startsWith("https://") ? poster : null,
    captions: captions?.startsWith("https://") ? captions : null,
  };
}
