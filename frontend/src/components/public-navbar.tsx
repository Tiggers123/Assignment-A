"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { API_BASE_URL } from "@/lib/config";

export function PublicNavbar() {
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/admin/auth/me`, {
          credentials: "include",
          cache: "no-store",
        });
        if (response.ok) {
          setIsAdmin(true);
        }
      } catch {
        setIsAdmin(false);
      }
    };

    void checkAuth();
  }, []);

  return (
    <nav className="topbar">
      <div className="topbar-inner">
        <div className="topbar-brand">
          <h1 className="topbar-title">Blog</h1>
        </div>
        <div className="topbar-actions">
          <Link className="ghost-button" href="/blogs">
            หน้ารวม Blog
          </Link>
          {isAdmin ? (
            <Link className="button" href="/admin/blogs">
              ไปยังหน้าแอดมิน
            </Link>
          ) : (
            <Link className="button" href="/admin/login">
              Admin Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
