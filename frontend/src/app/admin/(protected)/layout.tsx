import { PropsWithChildren } from 'react';
import { AdminProtectedShell } from '@/components/admin-protected-shell';

export default function AdminLayout({ children }: PropsWithChildren) {
  return <AdminProtectedShell>{children}</AdminProtectedShell>;
}
