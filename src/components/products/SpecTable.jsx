import Pending from "@/components/ui/Pending";
import { site } from "@/content/site";

/** Specification rows; unconfirmed values show a placeholder (or are hidden). */
export default function SpecTable({ rows, caption }) {
  const visible = site.showPlaceholders ? rows : rows.filter((r) => r.value != null);
  return (
    <table className="w-full border-collapse text-left">
      <caption className="sr-only">{caption}</caption>
      <tbody className="divide-y divide-line border-y border-line">
        {visible.map((row) => (
          <tr key={row.label}>
            <th scope="row" className="w-2/5 py-4 pr-6 align-top text-sm font-medium tracking-wide text-ink-soft uppercase sm:w-1/3">
              {row.label}
            </th>
            <td className="py-4 align-top text-ink">{row.value ?? <Pending>To be confirmed</Pending>}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
