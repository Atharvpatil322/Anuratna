"use client";

import { LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";

/**
 * Gentle fade-and-rise as content scrolls into view, once.
 * Use for below-the-fold content only. Pass `disabled` for content that can
 * appear in the first screen (it then renders immediately, which keeps
 * Largest Contentful Paint fast).
 *
 * Reduced motion: the initial state must match the server render (the server
 * cannot know the user's preference), so only the transition changes — the
 * content appears instantly, with no movement.
 */
export default function Reveal({ as = "div", delay = 0, y = 20, disabled = false, className, children }) {
  const reduce = useReducedMotion();

  if (disabled) {
    const Plain = as;
    return <Plain className={className}>{children}</Plain>;
  }

  const Tag = m[as] ?? m.div;

  return (
    <LazyMotion features={domAnimation} strict>
      <Tag
        className={className}
        initial={{ opacity: 0, y }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={reduce ? { duration: 0 } : { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </Tag>
    </LazyMotion>
  );
}
