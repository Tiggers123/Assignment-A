import Link from "next/link";

export function AuthNavbar() {
  return (
    <nav className="topbar">
      <div className="topbar-inner">
        <div className="topbar-brand">
          <h1 className="topbar-title">Blog</h1>
        </div>
        <div className="topbar-actions">
          <Link className="ghost-button" href="/blogs">
            กลับหน้ารวม Blog
          </Link>
        </div>
      </div>
    </nav>
  );
}
