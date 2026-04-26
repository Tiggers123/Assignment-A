'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import { API_BASE_URL, getAssetUrl } from '@/lib/config';
import { AdminBlog } from '@/lib/types';

type Props = {
  mode: 'create' | 'edit';
  initialBlog?: AdminBlog;
};

const BLOG_SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function normalizeSlugInput(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export function AdminBlogForm({ mode, initialBlog }: Props) {
  const router = useRouter();
  const [title, setTitle] = useState(initialBlog?.title ?? '');
  const [slug, setSlug] = useState(initialBlog?.slug ?? '');
  const [excerpt, setExcerpt] = useState(initialBlog?.excerpt ?? '');
  const [content, setContent] = useState(initialBlog?.content ?? '');
  const [isPublished, setIsPublished] = useState(initialBlog?.isPublished ?? false);
  const [coverImage, setCoverImage] = useState<File | null>(null);
  const [galleryImages, setGalleryImages] = useState<File[]>([]);
  const [keptGalleryUrls, setKeptGalleryUrls] = useState<string[]>(
    initialBlog?.images.map((image) => image.imageUrl) ?? [],
  );
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const displayedGallery = useMemo(
    () => initialBlog?.images.filter((image) => keptGalleryUrls.includes(image.imageUrl)) ?? [],
    [initialBlog?.images, keptGalleryUrls],
  );

  const removeExistingGallery = (url: string) => {
    setKeptGalleryUrls((current) => current.filter((item) => item !== url));
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setSuccess('');

    const trimmedTitle = title.trim();
    const normalizedSlug = normalizeSlugInput(slug);
    const trimmedExcerpt = excerpt.trim();
    const trimmedContent = content.trim();

    if (!trimmedTitle || !normalizedSlug || !trimmedExcerpt || !trimmedContent) {
      setError('กรุณากรอกข้อมูล Blog ให้ครบ');
      return;
    }

    if (!BLOG_SLUG_REGEX.test(normalizedSlug)) {
      setError('Slug ต้องใช้ตัวพิมพ์เล็ก ตัวเลข และเครื่องหมาย - เท่านั้น');
      return;
    }

    if (mode === 'create' && !coverImage) {
      setError('กรุณาอัปโหลดรูปปก');
      return;
    }

    if (keptGalleryUrls.length + galleryImages.length > 6) {
      setError('รูปเพิ่มเติมต้องไม่เกิน 6 รูป');
      return;
    }

    try {
      setSubmitting(true);
      const formData = new FormData();
      formData.set('title', trimmedTitle);
      formData.set('slug', normalizedSlug);
      formData.set('excerpt', trimmedExcerpt);
      formData.set('content', trimmedContent);
      formData.set('isPublished', String(isPublished));

      if (coverImage) {
        formData.set('coverImage', coverImage);
      }

      keptGalleryUrls.forEach((url) => formData.append('existingGalleryImageUrls', url));
      galleryImages.forEach((file) => formData.append('galleryImages', file));

      const path = mode === 'create' ? '/admin/blogs' : `/admin/blogs/${initialBlog?.id}`;
      const method = mode === 'create' ? 'POST' : 'PATCH';
      const response = await fetch(`${API_BASE_URL}${path}`, {
        method,
        credentials: 'include',
        body: formData,
      });

      if (!response.ok) {
        const text = await response.text();
        throw new Error(text || 'บันทึกข้อมูลไม่สำเร็จ');
      }

      setSlug(normalizedSlug);
      setSuccess(mode === 'create' ? 'สร้าง Blog เรียบร้อยแล้ว' : 'บันทึกการแก้ไขเรียบร้อยแล้ว');

      if (mode === 'create') {
        router.push('/admin/blogs');
      } else {
        router.refresh();
      }
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'บันทึกข้อมูลไม่สำเร็จ');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="panel stack admin-form" onSubmit={onSubmit}>
      <div>
        <div className="section-kicker">{mode === 'create' ? 'Create' : 'Edit'}</div>
        <h1 className="section-title" style={{ fontSize: '2.4rem' }}>
          {mode === 'create' ? 'สร้าง Blog ใหม่' : 'แก้ไข Blog'}
        </h1>
      </div>

      <div className="form-grid">
        <div className="field">
          <label htmlFor="title">ชื่อ Blog</label>
          <input id="title" value={title} onChange={(event) => setTitle(event.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="slug">URL Slug</label>
          <input
            id="slug"
            value={slug}
            onChange={(event) => setSlug(normalizeSlugInput(event.target.value))}
            placeholder="example-blog-slug"
          />

        </div>
        <div className="field-full">
          <label htmlFor="excerpt">เนื้อหาอย่างย่อ</label>
          <textarea id="excerpt" value={excerpt} onChange={(event) => setExcerpt(event.target.value)} />
        </div>
        <div className="field-full">
          <label htmlFor="content">เนื้อหาเต็ม</label>
          <textarea id="content" value={content} onChange={(event) => setContent(event.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="coverImage">รูปปก</label>
          <input
            id="coverImage"
            type="file"
            accept="image/*"
            onChange={(event) => setCoverImage(event.target.files?.[0] ?? null)}
          />
        </div>
        <div className="field">
          <label htmlFor="galleryImages">รูปเพิ่มเติม (ไม่เกิน 6 รูป)</label>
          <input
            id="galleryImages"
            type="file"
            accept="image/*"
            multiple
            onChange={(event) => setGalleryImages(Array.from(event.target.files ?? []))}
          />
        </div>
      </div>

      {initialBlog?.coverImageUrl ? (
        <div className="stack">
          <div className="muted">รูปปกปัจจุบัน</div>
          <div className="gallery-item" style={{ maxWidth: '320px' }}>
            <img alt={initialBlog.title} src={getAssetUrl(initialBlog.coverImageUrl)} />
          </div>
        </div>
      ) : null}

      {displayedGallery.length > 0 ? (
        <div className="stack">
          <div className="muted">รูปเพิ่มเติมปัจจุบัน</div>
          <div className="gallery-grid">
            {displayedGallery.map((image) => (
              <div className="stack" key={image.id}>
                <div className="gallery-item">
                  <img alt={`gallery-${image.id}`} src={getAssetUrl(image.imageUrl)} />
                </div>
                <button className="ghost-button" onClick={() => removeExistingGallery(image.imageUrl)} type="button">
                  ลบรูปนี้
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      <div className="field">
        <label className="checkbox-field">
          <input checked={isPublished} onChange={(event) => setIsPublished(event.target.checked)} type="checkbox" />
          เผยแพร่ Blog นี้
        </label>
      </div>

      {error ? <div className="error-box">{error}</div> : null}
      {success ? <div className="success-box">{success}</div> : null}

      <div className="inline-actions">
        <button className="button" disabled={submitting} type="submit">
          {submitting ? 'กำลังบันทึก...' : mode === 'create' ? 'สร้าง Blog' : 'บันทึกการแก้ไข'}
        </button>
        <Link className="ghost-button" href="/admin/blogs">
          กลับไปหน้ารายการ
        </Link>
      </div>
    </form>
  );
}
