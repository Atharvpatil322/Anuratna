import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "./cn";

const base =
  "group inline-flex items-center justify-center gap-2.5 rounded-full font-medium tracking-wide transition-colors duration-200 ease-out-soft focus-visible:outline-offset-4 disabled:cursor-not-allowed disabled:opacity-60";

const variants = {
  primary: "bg-chilli text-cream shadow-sm hover:bg-chilli-deep",
  secondary: "border border-chilli/70 text-chilli hover:border-chilli hover:bg-chilli/5",
  light: "bg-cream text-chilli hover:bg-sand",
  outlineLight: "border border-cream/70 text-cream hover:bg-cream/10",
};

const sizes = {
  md: "min-h-11 px-6 py-2.5 text-[0.95rem]",
  lg: "min-h-12 px-7 py-3 text-base",
};

export function buttonClasses({ variant = "primary", size = "md", className } = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

function ButtonIcon({ icon }) {
  if (icon === null) return null;
  const Icon = icon ?? ArrowRight;
  return (
    <Icon
      aria-hidden="true"
      className="size-4 shrink-0 transition-transform duration-200 ease-out-soft group-hover:translate-x-0.5"
      strokeWidth={1.75}
    />
  );
}

/** Link styled as a button. Pass `icon={null}` to hide the trailing icon. */
export function LinkButton({ href, variant, size, icon, className, children, ...props }) {
  return (
    <Link href={href} className={buttonClasses({ variant, size, className })} {...props}>
      <span>{children}</span>
      <ButtonIcon icon={icon} />
    </Link>
  );
}

export function Button({ type = "button", variant, size, icon = null, className, children, ...props }) {
  return (
    <button type={type} className={buttonClasses({ variant, size, className })} {...props}>
      <span>{children}</span>
      <ButtonIcon icon={icon} />
    </button>
  );
}

/**
 * Understated editorial text link with an arrow.
 * `tone="light"` for dark backgrounds (leaf green, ink brown).
 */
export function TextLink({ href, tone = "dark", className, children, ...props }) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2 font-medium underline underline-offset-[0.3em] transition-colors",
        tone === "light"
          ? "text-gold-light decoration-gold-light/40 hover:decoration-gold-light"
          : "text-chilli decoration-chilli/30 hover:decoration-chilli",
        className,
      )}
      {...props}
    >
      {children}
      <ArrowRight
        aria-hidden="true"
        className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
        strokeWidth={1.75}
      />
    </Link>
  );
}
