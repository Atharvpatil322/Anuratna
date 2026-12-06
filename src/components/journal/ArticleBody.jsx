import { Lightbulb } from "lucide-react";

/** Renders an article's structured body blocks (see content/journal.js). */
export default function ArticleBody({ blocks }) {
  return blocks.map((block, i) => {
    switch (block.type) {
      case "h2":
        return <h2 key={i}>{block.text}</h2>;
      case "h3":
        return <h3 key={i}>{block.text}</h3>;
      case "ul":
        return (
          <ul key={i}>
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        );
      case "ol":
        return (
          <ol key={i}>
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        );
      case "tip":
        return (
          <aside key={i} className="!mt-10 flex gap-4 rounded-sm border-l-2 border-gold bg-sand/50 p-6">
            <Lightbulb aria-hidden="true" className="mt-1 size-5 shrink-0 text-ochre-deep" strokeWidth={1.5} />
            <p className="text-ink">
              <strong className="font-medium">Kitchen tip: </strong>
              {block.text}
            </p>
          </aside>
        );
      default:
        return <p key={i}>{block.text}</p>;
    }
  });
}
