import Link from 'next/link';
import { getAssetUrl } from '@/lib/config';
import { formatDate } from '@/lib/format';
import { BlogListItem } from '@/lib/types';

export function BlogCard({ blog }: { blog: BlogListItem }) {
  return (
    <article className="blog-card">
      <div>
        <img src={getAssetUrl(blog.coverImageUrl)} alt={blog.title} />
      </div>
      <div className="blog-card-body">
        <div className="section-kicker">Blog Post</div>
        <h2 className="blog-title">{blog.title}</h2>
        <div className="meta-line">
          <span>โพสต์เมื่อ {formatDate(blog.publishedAt)}</span>
        </div>
        <p className="excerpt">{blog.excerpt}</p>
        <div className="inline-actions" style={{ marginTop: '16px' }}>
          <Link className="button" href={`/blogs/${blog.slug}`}>
            อ่านรายละเอียด
          </Link>
        </div>
      </div>
    </article>
  );
}
