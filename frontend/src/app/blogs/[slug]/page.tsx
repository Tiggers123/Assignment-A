import { CommentForm } from "@/components/comment-form";
import { PublicNavbar } from "@/components/public-navbar";
import { SectionHeader } from "@/components/section-header";
import { StateNotice } from "@/components/state-notice";
import { API_BASE_URL, getAssetUrl } from "@/lib/config";
import { formatDate } from "@/lib/format";
import { BlogDetail } from "@/lib/types";

type Params = Promise<{ slug: string }>;

export default async function BlogDetailPage({ params }: { params: Params }) {
  const { slug } = await params;
  const response = await fetch(`${API_BASE_URL}/blogs/${slug}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    return (
      <div className="page-shell">
        <StateNotice tone="error">
          ไม่พบบทความนี้ หรือบทความยังไม่ได้เผยแพร่
        </StateNotice>
      </div>
    );
  }

  const blog = (await response.json()) as BlogDetail;

  return (
    <>
      <PublicNavbar />

      <div className="page-shell page-shell-with-nav stack">
        <section className="detail-grid">
          <div className="stack">
            <div className="detail-cover">
              <img alt={blog.title} src={getAssetUrl(blog.coverImageUrl)} />
            </div>
            {blog.images.length > 0 ? (
              <div className="gallery-grid">
                {blog.images.map((image) => (
                  <div className="gallery-item" key={image.id}>
                    <img
                      alt={`gallery-${image.id}`}
                      src={getAssetUrl(image.imageUrl)}
                    />
                  </div>
                ))}
              </div>
            ) : null}
          </div>

          <div className="panel stack">
            <SectionHeader
              kicker="Blog Detail"
              title={blog.title}
              titleClassName="page-title"
            />
            <div className="meta-line">
              <span>วันที่โพสต์: {formatDate(blog.publishedAt)}</span>
              <span>ผู้เข้าชม: {blog.viewCount}</span>
            </div>
            <p className="body-copy">{blog.content}</p>
          </div>
        </section>

        <section className="panel stack">
          <SectionHeader
            kicker="Comment"
            title="ส่งความคิดเห็น"
            titleStyle={{ fontSize: "2rem", margin: "10px 0" }}
          />
          <CommentForm blogId={blog.id} />
        </section>

        <section className="panel stack">
          <SectionHeader
            kicker="Approved Comments"
            title="ความคิดเห็นที่ผ่านการอนุมัติแล้ว"
            titleStyle={{ fontSize: "2rem", margin: "10px 0" }}
          />
          {blog.comments.length === 0 ? (
            <StateNotice tone="empty">
              ยังไม่มีความคิดเห็นที่ผ่านการอนุมัติ
            </StateNotice>
          ) : (
            <div className="comment-list">
              {blog.comments.map((comment) => (
                <article className="comment-card" key={comment.id}>
                  <div className="meta-line">
                    <strong>{comment.authorName}</strong>
                    <span>{formatDate(comment.createdAt)}</span>
                  </div>
                  <p className="excerpt">{comment.content}</p>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </>
  );
}
