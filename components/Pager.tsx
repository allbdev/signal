import Link from "next/link";

interface Props {
  page: number;
  totalPages: number;
  href: (page: number) => string;
  olderLabel: string;
  newerLabel: string;
  statusLabel: string;
}

/** "Load older" style pagination: newer on the left, older on the right, centred. */
export function Pager({ page, totalPages, href, olderLabel, newerLabel, statusLabel }: Props) {
  if (totalPages <= 1) return null;
  return (
    <nav aria-label={statusLabel} className="flex flex-wrap items-center justify-center gap-4">
      {page > 1 && (
        <Link href={href(page - 1)} rel="prev" className="btn-secondary">
          ← {newerLabel}
        </Link>
      )}
      {page > 1 && <span className="meta">{statusLabel}</span>}
      {page < totalPages && (
        <Link href={href(page + 1)} rel="next" className="btn-secondary">
          {olderLabel} →
        </Link>
      )}
    </nav>
  );
}
