export interface BlogTableProps {
  caption?: string;
  columns?: { header?: string }[];
  /** Each row holds one cell per column, in column order. */
  rows?: { cells?: { value?: string }[] }[];
}
