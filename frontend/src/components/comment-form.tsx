"use client";

import { useState } from "react";
import { API_BASE_URL } from "@/lib/config";

const THAI_NUMBER_SPACE_REGEX = /^[\u0E00-\u0E7F0-9\s]+$/;

export function CommentForm({ blogId }: { blogId: number }) {
  const [authorName, setAuthorName] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    const trimmedName = authorName.trim();
    const trimmedContent = content.trim();

    if (!trimmedName) {
      setError("กรุณากรอกชื่อผู้ส่ง");
      return;
    }

    if (!trimmedContent) {
      setError("กรุณากรอกข้อความ");
      return;
    }

    if (!THAI_NUMBER_SPACE_REGEX.test(trimmedContent)) {
      setError("ข้อความต้องเป็นภาษาไทย ตัวเลข และเว้นวรรคเท่านั้น");
      return;
    }

    try {
      setSubmitting(true);
      const response = await fetch(`${API_BASE_URL}/blogs/${blogId}/comments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          authorName: trimmedName,
          content: trimmedContent,
        }),
      });

      if (!response.ok) {
        const text = await response.text();
        throw new Error(text || "Request failed");
      }

      setAuthorName("");
      setContent("");
      setSuccess("ส่งความคิดเห็นเรียบร้อยแล้ว และกำลังรอการอนุมัติจาก admin");
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "ส่งความคิดเห็นไม่สำเร็จ",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="stack" onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="authorName">ชื่อผู้ส่ง</label>
        <input
          id="authorName"
          value={authorName}
          onChange={(event) => setAuthorName(event.target.value)}
          placeholder="เช่น สมหญิง"
        />
      </div>
      <div className="field">
        <label htmlFor="content">ข้อความ</label>
        <textarea
          id="content"
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder="พิมพ์ความคิดเห็นเป็นภาษาไทยและตัวเลขเท่านั้น"
        />
      </div>
      {error ? <div className="error-box">{error}</div> : null}
      {success ? <div className="success-box">{success}</div> : null}
      <div>
        <button className="button" disabled={submitting} type="submit">
          {submitting ? "กำลังส่ง..." : "ส่งความคิดเห็น"}
        </button>
      </div>
    </form>
  );
}
