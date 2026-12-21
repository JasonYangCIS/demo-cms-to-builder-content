import type { BlogTableProps } from "./blog-table.types";

/**
 * Contentful `blogTable`. The Contentful shape ({key, header} columns and
 * {[key]: value} rows) does not fit Builder inputs, so rows here are ordered
 * cell lists. The content migration maps each row's keys to column order.
 */
export function BlogTable({ caption, columns = [], rows = [] }: BlogTableProps) {
  if (columns.length === 0 || rows.length === 0) return null;
  return (
    <div className="my-8 overflow-x-auto border border-void-4">
      <table className="w-full border-collapse text-left text-sm">
        {caption && (
          <caption className="border-b border-void-4 bg-void-2 px-4 py-3 text-left font-mono text-xs uppercase tracking-widest text-ink-2">
            {caption}
          </caption>
        )}
        <thead className="bg-void-2">
          <tr>
            {columns.map((c, i) => (
              <th
                key={i}
                scope="col"
                className="px-4 py-3 font-mono text-xs uppercase tracking-widest text-cyan-2"
              >
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-t border-void-4">
              {columns.map((_, j) =>
                j === 0 ? (
                  <th key={j} scope="row" className="px-4 py-3 font-semibold text-ink-0">
                    {row.cells?.[j]?.value}
                  </th>
                ) : (
                  <td key={j} className="px-4 py-3 text-ink-1">
                    {row.cells?.[j]?.value}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
