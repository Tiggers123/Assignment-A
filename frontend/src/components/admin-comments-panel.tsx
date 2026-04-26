'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { SectionHeader } from '@/components/section-header';
import { StateNotice } from '@/components/state-notice';
import { API_BASE_URL } from '@/lib/config';
import { formatDate } from '@/lib/format';
import { AdminComment } from '@/lib/types';

type CommentStatus = 'pending' | 'approved' | 'rejected';

export function AdminCommentsPanel({ initialStatus }: { initialStatus?: CommentStatus }) {
  const [status, setStatus] = useState<CommentStatus | ''>(initialStatus ?? '');
  const [comments, setComments] = useState<AdminComment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadComments = async (targetStatus: CommentStatus | '' = status) => {
    try {
      setLoading(true);
      setError('');

      const params = new URLSearchParams();

      if (targetStatus) {
        params.set('status', targetStatus);
      }

      const query = params.toString();
      const response = await fetch(`${API_BASE_URL}/admin/comments${query ? `?${query}` : ''}`, {
        credentials: 'include',
        cache: 'no-store',
      });

      if (!response.ok) {
        throw new Error('ไม่สามารถโหลดรายการ comment ได้');
      }

      const data = (await response.json()) as AdminComment[];
      setComments(data);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : 'ไม่สามารถโหลดรายการ comment ได้');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadComments(status);
  }, []);

  const reviewComment = async (id: number, action: 'approve' | 'reject') => {
    try {
      setError('');
      setLoading(true);

      const response = await fetch(`${API_BASE_URL}/admin/comments/${id}/${action}`, {
        method: 'PATCH',
        credentials: 'include',
      });

      if (!response.ok) {
        const message = await response.text();
        throw new Error(message || 'อัปเดตสถานะ comment ไม่สำเร็จ');
      }

      await loadComments(status);
    } catch (actionError) {
      setError(actionError instanceof Error ? actionError.message : 'อัปเดตสถานะ comment ไม่สำเร็จ');
      setLoading(false);
    }
  };

  const filters: { label: string; value: CommentStatus | '' }[] = [
    { label: 'ทั้งหมด', value: '' },
    { label: 'Pending', value: 'pending' },
    { label: 'Approved', value: 'approved' },
    { label: 'Rejected', value: 'rejected' },
  ];

  return (
    <div className="stack">
      <div className="panel">
        <SectionHeader
          kicker="Moderation"
          title="จัดการ Comment"
          titleStyle={{ fontSize: '2.3rem', margin: '10px 0' }}
        />
      </div>

      <div className="tabs">
        {filters.map((filter) => (
          <button
            className={`tab-link ${status === filter.value ? 'active' : ''}`}
            key={filter.label}
            onClick={() => {
              setStatus(filter.value);
              void loadComments(filter.value);
            }}
            type="button"
          >
            {filter.label}
          </button>
        ))}
      </div>

      {loading ? <StateNotice>กำลังโหลด comment...</StateNotice> : null}
      {error ? <StateNotice tone="error">{error}</StateNotice> : null}
      {!loading && comments.length === 0 ? <StateNotice tone="empty">ยังไม่มี comment ในเงื่อนไขนี้</StateNotice> : null}

      <div className="stack">
        {comments.map((comment) => (
          <article className="panel" key={comment.id}>
            <div className="inline-actions">
              <div>
                <h2 className="section-title" style={{ fontSize: '1.5rem', margin: 0 }}>
                  {comment.authorName}
                </h2>
                <div className="meta-line">
                  <span>บทความ: {comment.blog.title}</span>
                  <span>ส่งเมื่อ: {formatDate(comment.createdAt)}</span>
                  {comment.reviewedAt ? <span>รีวิวเมื่อ: {formatDate(comment.reviewedAt)}</span> : null}
                </div>
              </div>
              <span className={`status-pill ${comment.status}`}>{comment.status}</span>
            </div>
            <p className="excerpt">{comment.content}</p>
            <div className="inline-actions">
              <Link className="ghost-button" href={`/blogs/${comment.blog.slug}`} target="_blank">
                เปิดหน้า Blog
              </Link>
              <button className="button" onClick={() => reviewComment(comment.id, 'approve')} type="button">
                Approve
              </button>
              <button className="danger-button" onClick={() => reviewComment(comment.id, 'reject')} type="button">
                Reject
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
