import { BlogCard } from "@/components/blog-card";
import { Pagination } from "@/components/pagination";
import { PublicNavbar } from "@/components/public-navbar";
import { API_BASE_URL } from "@/lib/config";
import { BlogListItem } from "@/lib/types";

type SearchParams = Promise<{ page?: string; search?: string }>;

export default async function BlogsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const page = Math.max(1, Number(params.page ?? "1") || 1);
  const search = params.search?.trim() ?? "";
  const query = new URLSearchParams({ page: String(page), limit: "10" });

  if (search) {
    query.set("search", search);
  }

  const response = await fetch(`${API_BASE_URL}/blogs?${query.toString()}`, {
    cache: "no-store",
  });
  const data = (await response.json()) as {
    items: BlogListItem[];
    meta: { page: number; totalPages: number; total: number };
  };

  return (
    <>
      <PublicNavbar />

      <div className="page-shell page-shell-with-nav">
        <form action="/blogs" className="search-bar panel">
          <label className="field">
            <div className="search-row">
              <input
                defaultValue={search}
                name="search"
                placeholder="ค้นหาชื่อ blog..."
              />
              <button className="button" type="submit">
                ค้นหา
              </button>
            </div>
          </label>
        </form>

        <section className="blog-list">
          {data.items.length === 0 ? (
            <div className="empty-state">ไม่พบบทความที่ตรงกับคำค้นนี้</div>
          ) : (
            data.items.map((blog) => <BlogCard blog={blog} key={blog.id} />)
          )}
        </section>

        <Pagination
          page={data.meta.page}
          search={search}
          totalPages={data.meta.totalPages}
        />
      </div>
    </>
  );
}
