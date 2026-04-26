import { AdminBlogEditor } from '@/components/admin-blog-editor';

type Params = Promise<{ id: string }>;

export default async function EditBlogPage({ params }: { params: Params }) {
  const { id } = await params;
  return <AdminBlogEditor blogId={Number(id)} />;
}
