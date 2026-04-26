"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AdminLoginForm } from "@/components/admin-login-form";
import { AuthNavbar } from "@/components/auth-navbar";
import { SectionHeader } from "@/components/section-header";
import { API_BASE_URL } from "@/lib/config";
import { StateNotice } from "@/components/state-notice";

export default function AdminLoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkSession = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/admin/auth/me`, {
          credentials: "include",
          cache: "no-store",
        });

        if (response.ok) {
          router.replace("/admin/blogs");
        }
      } catch {
        // Not logged in, stay on login page
      } finally {
        setLoading(false);
      }
    };

    void checkSession();
  }, [router]);

  if (loading) {
    return (
      <div className="admin-page-shell">
        <StateNotice>กำลังตรวจสอบสิทธิ์...</StateNotice>
      </div>
    );
  }

  return (
    <>
      <AuthNavbar />
      <div className="page-shell page-shell-with-nav">
        <section
          className="hero-card"
          style={{ maxWidth: "760px", margin: "12px auto 0" }}
        >
          <SectionHeader
            kicker="Admin Access"
            title="เข้าสู่ระบบแอดมิน"
            titleClassName="hero-title"
            titleStyle={{ maxWidth: "12ch" }}
          />
          <AdminLoginForm />
        </section>
      </div>
    </>
  );
}
