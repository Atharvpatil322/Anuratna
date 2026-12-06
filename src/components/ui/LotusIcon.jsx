/** Line-drawn lotus in the Lucide style (24px grid, currentColor stroke). */
export default function LotusIcon({ className, strokeWidth = 1.5 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M12 4c2.2 2.2 3 4.8 3 7.4 0 2.6-1.3 4.8-3 6.1-1.7-1.3-3-3.5-3-6.1C9 8.8 9.8 6.2 12 4Z" />
      <path d="M9.2 8.6C6.7 8.6 4.8 9.6 4 10.4c.4 3.6 3.6 6.6 8 7.1" />
      <path d="M14.8 8.6c2.5 0 4.4 1 5.2 1.8-.4 3.6-3.6 6.6-8 7.1" />
      <path d="M4.6 13.1C3.4 13.2 2.5 13.6 2 14c1.4 2.4 5 3.6 10 3.5 5 .1 8.6-1.1 10-3.5-.5-.4-1.4-.8-2.6-.9" />
      <path d="M7 20.5h10" />
    </svg>
  );
}
