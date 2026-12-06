import { cn } from "./cn";

/*
 * Decorative botanical and heritage motifs, drawn as inline SVG so they
 * inherit colour (currentColor), scale crisply and cost no image requests.
 * All are aria-hidden: they carry no content.
 */

/** Four-petal flower, echoing the motif on Anuratna's packaging. */
export function Motif({ className }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={cn("size-4", className)}>
      <g fill="currentColor">
        <path d="M12 2.5c1.6 2.6 1.6 5.4 0 8-1.6-2.6-1.6-5.4 0-8Z" />
        <path d="M12 21.5c-1.6-2.6-1.6-5.4 0-8 1.6 2.6 1.6 5.4 0 8Z" />
        <path d="M2.5 12c2.6-1.6 5.4-1.6 8 0-2.6 1.6-5.4 1.6-8 0Z" />
        <path d="M21.5 12c-2.6 1.6-5.4 1.6-8 0 2.6-1.6 5.4-1.6 8 0Z" />
        <circle cx="12" cy="12" r="1.1" />
        <circle cx="5.6" cy="5.6" r=".7" />
        <circle cx="18.4" cy="5.6" r=".7" />
        <circle cx="5.6" cy="18.4" r=".7" />
        <circle cx="18.4" cy="18.4" r=".7" />
      </g>
    </svg>
  );
}

/** Horizontal rule with the central motif: ——— ✣ ——— */
export function OrnamentDivider({ className, tone = "dark" }) {
  const line = tone === "light" ? "bg-cream/40" : "bg-gold/60";
  return (
    <div aria-hidden="true" className={cn("flex items-center justify-center gap-4", className)}>
      <span className={cn("h-px w-16 sm:w-24", line)} />
      <Motif className={tone === "light" ? "text-gold-light" : "text-gold"} />
      <span className={cn("h-px w-16 sm:w-24", line)} />
    </div>
  );
}

/** Fine line-drawn leafy sprig for margins and section corners. */
export function LeafSprig({ className, strokeWidth = 1.1 }) {
  const leaves = [
    // [cx, cy, rotation, length]
    [52, 40, -38, 30],
    [70, 66, 40, 32],
    [46, 96, -44, 34],
    [72, 124, 44, 34],
    [44, 156, -48, 32],
    [68, 184, 46, 28],
  ];
  return (
    <svg
      viewBox="0 0 120 240"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      className={cn("h-48 w-auto", className)}
    >
      <path d="M60 236C54 190 66 150 58 104 52 70 60 36 64 6" />
      {leaves.map(([cx, cy, rot, len], i) => (
        <g key={i} transform={`translate(${cx} ${cy}) rotate(${rot})`}>
          <path d={`M0 0C${len * 0.3} -${len * 0.32} ${len * 0.75} -${len * 0.3} ${len} 0 ${len * 0.75} ${len * 0.3} ${len * 0.3} ${len * 0.32} 0 0Z`} />
          <path d={`M2 0H${len * 0.86}`} strokeWidth={strokeWidth * 0.7} />
        </g>
      ))}
      <path d="M64 6c5 4 7 10 6 16-5-3-7-9-6-16Z" />
    </svg>
  );
}

/** Soft organic wave, used as a section edge (e.g. the chilli band in the hero). */
export function WaveEdge({ className, flip = false }) {
  return (
    <svg
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      className={cn("block h-12 w-full sm:h-16", flip && "rotate-180", className)}
    >
      <path fill="currentColor" d="M0 120V70c180-38 360-58 560-40s380 64 560 54 250-36 320-54v90H0Z" />
    </svg>
  );
}
