import Link from 'next/link';

export function Pagination({
  page,
  totalPages,
  search,
}: {
  page: number;
  totalPages: number;
  search?: string;
}) {
  const previousPage = Math.max(1, page - 1);
  const nextPage = Math.min(totalPages, page + 1);
  const buildHref = (targetPage: number) => {
    const params = new URLSearchParams();

    if (search) {
      params.set('search', search);
    }

    if (targetPage > 1) {
      params.set('page', String(targetPage));
    }

    const query = params.toString();
    return query ? `/blogs?${query}` : '/blogs';
  };

  return (
    <div className="pagination">
      <Link href={buildHref(previousPage)} aria-disabled={page === 1}>
        หน้าก่อนหน้า
      </Link>
      <span>
        หน้า {page} / {totalPages}
      </span>
      <Link href={buildHref(nextPage)} aria-disabled={page === totalPages}>
        หน้าถัดไป
      </Link>
    </div>
  );
}
