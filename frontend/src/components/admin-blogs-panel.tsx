'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { SectionHeader } from '@/components/section-header';
import { StateNotice } from '@/components/state-notice';
import { API_BASE_URL } from '@/lib/config';
import { formatDate } from '@/lib/format';
import { AdminBlog } from '@/lib/types';

export function AdminBlogsPanel() {
  const [blogs, setBlogs] = useState<AdminBlog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadBlogs = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await fetch(`${API_BASE_URL}/admin/blogs`, {
        credentials: 'include',
        cache: 'no-store',
      });

      if (!response.ok) {
        throw new Error('ไม่สามารถโหลดรายการ Blog ได้');
      }

      const data = (await response.json()) as AdminBlog[];
      setBlogs(data);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : 'ไม่สามารถโหลดรายการ Blog ได้');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadBlogs();
  }, []);

  const changePublishStatus = async (id: number, action: 'publish' | 'unpublish') => {
    try {
      setError('');
      setLoading(true);

      const response = await fetch(`${API_BASE_URL}/admin/blogs/${id}/${action}`, {
        method: 'PATCH',
        credentials: 'include',
      });

      if (!response.ok) {
        const message = await response.text();
        throw new Error(message || 'เปลี่ยนสถานะ Blog ไม่สำเร็จ');
      }

      await loadBlogs();
    } catch (actionError) {
      setError(actionError instanceof Error ? actionError.message : 'เปลี่ยนสถานะ Blog ไม่สำเร็จ');
      setLoading(false);
    }
  };

  if (loading) {
    return <StateNotice>กำลังโหลดรายการ Blog...</StateNotice>;
  }

  return (
    <div className="stack">
      <div className="panel admin-header-panel">
        <SectionHeader
          kicker="Overview"
          title="จัดการ Blog ทั้งหมด"
          titleStyle={{ fontSize: '2.3rem' }}
          actions={
            <Link className="button" href="/admin/blogs/new">
              สร้าง Blog ใหม่
            </Link>
          }
        />
      </div>

      {error ? <StateNotice tone="error">{error}</StateNotice> : null}

      <div className="stats-grid">
        <div className="panel">
          <div className="section-kicker">Total</div>
          <div className="page-title" style={{ fontSize: '2.4rem' }}>
            {blogs.length}
          </div>
        </div>
        <div className="panel">
          <div className="section-kicker">Published</div>
          <div className="page-title" style={{ fontSize: '2.4rem' }}>
            {blogs.filter((blog) => blog.isPublished).length}
          </div>
        </div>
        <div className="panel">
          <div className="section-kicker">Draft</div>
          <div className="page-title" style={{ fontSize: '2.4rem' }}>
            {blogs.filter((blog) => !blog.isPublished).length}
          </div>
        </div>
      </div>

      <div className="stack">
        {blogs.map((blog) => (
          <article className="panel admin-blog-card" key={blog.id}>
            <div className="inline-actions">
              <div>
                <h2 className="section-title" style={{ fontSize: '1.8rem', margin: 0 }}>
                  {blog.title}
                </h2>
                <div className="meta-line">
                  <span>Slug: /blogs/{blog.slug}</span>
                  <span>วันที่โพสต์: {formatDate(blog.publishedAt)}</span>
                  <span>ยอดเข้าชม: {blog.viewCount}</span>
                  <span>Comments: {blog._count?.comments ?? 0}</span>
                </div>
              </div>
              <span className={`status-pill ${blog.isPublished ? 'published' : 'unpublished'}`}>
                {blog.isPublished ? 'Published' : 'Unpublished'}
              </span>
            </div>

            <p className="excerpt">{blog.excerpt}</p>

            <div className="inline-actions buttons-row">
              <Link className="button" href={`/admin/blogs/${blog.id}`}>
                แก้ไข Blog
              </Link>
              <button
                className="ghost-button"
                onClick={() => changePublishStatus(blog.id, blog.isPublished ? 'unpublish' : 'publish')}
                type="button"
              >
                {blog.isPublished ? 'Unpublish' : 'Publish'}
              </button>
              <Link className="ghost-button" href={`/blogs/${blog.slug}`} target="_blank">
                ดูหน้า Public
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
