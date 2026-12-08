import { cn } from "./cn";
import { site } from "@/content/site";

/*
 * Social profile links from site.social.
 * Profiles without an href are "coming soon": shown as a muted, non-clickable
 * placeholder while site.showPlaceholders is true, and hidden otherwise.
 *
 * variant "icons" — a row of round icon buttons (footer)
 * variant "list"  — icon + handle per line (Contact page)
 */

// Simple line icons on a 24×24 grid, matching the stroke style of the Lucide icons used elsewhere.
const icons = {
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" />
    </>
  ),
  linkedin: (
    <>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </>
  ),
  facebook: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
};

function SocialIcon({ network, className }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {icons[network]}
    </svg>
  );
}

export function getSocialProfiles() {
  return site.social.filter((p) => icons[p.network] && (p.href || site.showPlaceholders));
}

export default function SocialLinks({ variant = "icons", className }) {
  const profiles = getSocialProfiles();
  if (!profiles.length) return null;

  if (variant === "list") {
    return (
      <ul className={cn("space-y-3", className)}>
        {profiles.map((p) => (
          <li key={p.network} className="flex items-center gap-3">
            <SocialIcon network={p.network} className={cn("size-5 shrink-0", p.href ? "text-terracotta" : "text-ink-soft/50")} />
            {p.href ? (
              <a href={p.href} target="_blank" rel="noopener noreferrer" className="text-ink hover:text-chilli">
                {p.handle}
                <span className="sr-only"> on {p.label} (opens in a new tab)</span>
              </a>
            ) : (
              <span className="text-ink-soft">
                {p.label} <span className="text-sm italic">— coming soon</span>
              </span>
            )}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className={cn("flex flex-wrap gap-3", className)}>
      {profiles.map((p) =>
        p.href ? (
          <li key={p.network}>
            <a
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              title={p.label}
              className="flex size-10 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-chilli hover:text-chilli"
            >
              <SocialIcon network={p.network} className="size-[1.125rem]" />
              <span className="sr-only">{p.label} (opens in a new tab)</span>
            </a>
          </li>
        ) : (
          <li key={p.network}>
            <span
              title={`${p.label} — coming soon`}
              className="flex size-10 items-center justify-center rounded-full border border-dashed border-line text-ink-soft/50"
            >
              <SocialIcon network={p.network} className="size-[1.125rem]" />
              <span className="sr-only">{p.label} — coming soon</span>
            </span>
          </li>
        ),
      )}
    </ul>
  );
}
