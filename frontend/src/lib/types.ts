export type BlogListItem = {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  coverImageUrl: string;
  publishedAt: string | null;
};

export type BlogDetail = {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImageUrl: string;
  publishedAt: string | null;
  viewCount: number;
  images: { id: number; imageUrl: string; sortOrder: number }[];
  comments: { id: number; authorName: string; content: string; createdAt: string }[];
};

export type AdminBlog = {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImageUrl: string;
  isPublished: boolean;
  publishedAt: string | null;
  viewCount: number;
  images: { id: number; imageUrl: string; sortOrder: number }[];
  _count?: { comments: number };
};

export type AdminComment = {
  id: number;
  authorName: string;
  content: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  reviewedAt: string | null;
  blog: { id: number; title: string; slug: string };
  reviewedByAdmin?: { id: number; username: string } | null;
};
