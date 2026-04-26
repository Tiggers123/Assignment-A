"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { StateNotice } from "@/components/state-notice";
import { API_BASE_URL } from "@/lib/config";

const ADMIN_USERNAME_REGEX = /^[a-zA-Z0-9_-]+$/;

export function AdminRegisterForm() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const trimmedUsername = username.trim();

    if (!trimmedUsername || !password || !confirmPassword) {
      setError("กรุณากรอกข้อมูลให้ครบ");
      return;
    }

    if (!ADMIN_USERNAME_REGEX.test(trimmedUsername)) {
      setError("Username ใช้ได้เฉพาะตัวอักษร ตัวเลข _ และ -");
      return;
    }

    if (password.length < 6) {
      setError("Password ต้องมีอย่างน้อย 6 ตัวอักษร");
      return;
    }

    if (password !== confirmPassword) {
      setError("Password และ Confirm Password ไม่ตรงกัน");
      return;
    }

    try {
      setSubmitting(true);
      const response = await fetch(`${API_BASE_URL}/admin/auth/register`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username: trimmedUsername, password }),
      });

      if (!response.ok) {
        const text = await response.text();
        throw new Error(text || "Register failed");
      }

      router.push("/admin/blogs");
      router.refresh();
    } catch (registerError) {
      setError(
        registerError instanceof Error
          ? registerError.message
          : "Register failed",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="stack" onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="username">Username</label>
        <input
          id="username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          placeholder="เช่น admin_team"
        />
      </div>
      <div className="field">
        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </div>
      <div className="field">
        <label htmlFor="confirmPassword">Confirm Password</label>
        <input
          id="confirmPassword"
          type="password"
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
        />
      </div>
      {error ? <StateNotice tone="error">{error}</StateNotice> : null}
      <button className="button" disabled={submitting} type="submit">
        {submitting ? "กำลังสมัคร..." : "สมัคร Admin"}
      </button>
      <div className="admin-auth-footer">
        <span>มีบัญชีอยู่แล้ว?</span>
        <Link href="/admin/login">เข้าสู่ระบบ</Link>
      </div>
    </form>
  );
}
