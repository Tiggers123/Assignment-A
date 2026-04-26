'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { StateNotice } from '@/components/state-notice';
import { API_BASE_URL } from '@/lib/config';

export function AdminLoginForm() {
  const router = useRouter();
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin1234');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    try {
      setSubmitting(true);
      const response = await fetch(`${API_BASE_URL}/admin/auth/login`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      if (!response.ok) {
        const text = await response.text();
        throw new Error(text || 'Login failed');
      }

      router.push('/admin/blogs');
      router.refresh();
    } catch (loginError) {
      setError(loginError instanceof Error ? loginError.message : 'Login failed');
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
          placeholder="User Name"
        />
      </div>
      <div className="field">
        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="User Password"
        />
      </div>
      {error ? <StateNotice tone="error">{error}</StateNotice> : null}
      <button className="button" disabled={submitting} type="submit">
        {submitting ? 'กำลังเข้าสู่ระบบ...' : 'ลงชื่อเข้าใช้'}
      </button>
      <div className="admin-auth-footer">
        <span>ยังไม่ได้เป็นสมาชิก?</span>
        <Link href="/admin/register">ลงทะเบียน</Link>
      </div>
    </form>
  );
}
