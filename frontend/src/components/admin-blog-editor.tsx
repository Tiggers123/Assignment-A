'use client';

import { useEffect, useState } from 'react';
import { API_BASE_URL } from '@/lib/config';
import { AdminBlog } from '@/lib/types';
import { AdminBlogForm } from './admin-blog-form';

export function AdminBlogEditor({ blogId }: { blogId: number }) {
  const [blog, setBlog] = useState<AdminBlog | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadBlog = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/admin/blogs/${blogId}`, {
          credentials: 'include',
          cache: 'no-store',
        });

        if (!response.ok) {
          throw new Error('ไม่สามารถโหลด Blog นี้ได้');
        }

        const data = (await response.json()) as AdminBlog;
        setBlog(data);
      } catch (loadError) {
        setError(loadError instanceof Error ? loadError.message : 'ไม่สามารถโหลด Blog นี้ได้');
      } finally {
        setLoading(false);
      }
    };

    void loadBlog();
  }, [blogId]);

  if (loading) {
    return <div className="panel">กำลังโหลดข้อมูล Blog...</div>;
  }

  if (error || !blog) {
    return <div className="error-box">{error || 'ไม่พบข้อมูล Blog'}</div>;
  }

  return <AdminBlogForm initialBlog={blog} mode="edit" />;
}
