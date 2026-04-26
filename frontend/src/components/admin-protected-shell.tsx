"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { PropsWithChildren, useEffect, useState } from "react";
import { SectionHeader } from "@/components/section-header";
import { StateNotice } from "@/components/state-notice";
import { API_BASE_URL } from "@/lib/config";

type AdminState = {
  id: number;
  username: string;
};

export function AdminProtectedShell({ children }: PropsWithChildren) {
  const pathname = usePathname();
  const router = useRouter();
  const [admin, setAdmin] = useState<AdminState | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadSession = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/admin/auth/me`, {
          credentials: "include",
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Unauthorized");
        }

        const data = (await response.json()) as AdminState;
        setAdmin(data);
      } catch {
        router.replace("/admin/login");
      } finally {
        setLoading(false);
      }
    };

    void loadSession();
  }, [router]);

  const logout = async () => {
    await fetch(`${API_BASE_URL}/admin/auth/logout`, {
      method: "POST",
      credentials: "include",
    });

    router.replace("/admin/login");
  };

  if (loading) {
    return (
      <div className="admin-page-shell">
        <StateNotice>กำลังตรวจสอบสิทธิ์ผู้ดูแล...</StateNotice>
      </div>
    );
  }

  return (
    <div className="admin-page-shell">
      <div className="admin-shell">
        <aside className="panel admin-sidebar">
          <SectionHeader
            kicker="Admin Panel"
            title="Blog Workspace"
            titleStyle={{ fontSize: "2rem", margin: "10px 0" }}
          />
          <nav className="admin-nav">
            <Link
              className={pathname.includes("/admin/blogs") ? "active" : ""}
              href="/admin/blogs"
            >
              จัดการ Blog
            </Link>
            <Link
              className={pathname.includes("/admin/comments") ? "active" : ""}
              href="/admin/comments"
            >
              จัดการ Comment
            </Link>
          </nav>
          <div style={{ marginTop: "18px" }}>
            <button className="ghost-button" onClick={logout} type="button">
              ออกจากระบบ
            </button>
          </div>
        </aside>
        <main className="stack">{children}</main>
      </div>
    </div>
  );
}
